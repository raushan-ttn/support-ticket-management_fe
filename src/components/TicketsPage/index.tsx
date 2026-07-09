'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import StatCard from '@/components/common/StatCard';
import TicketListItem from '@/components/common/TicketListItem';
import CreateTicketForm from '@/components/TicketsPage/dependencies/CreateTicketForm';
import { ticketRowToListItem, toApiStatus } from '@/lib/ticket-mappers';
import { useGetTicketsQuery } from '@/services/ticket-api';
import { TICKET_STATUS, TICKET_STATUS_SLUG, type TicketStatus } from '@/types/ticket';
import styles from './TicketsPage.module.scss';

interface TicketsPageProps {
  readonly statusFilter?: TicketStatus;
}

const DURATION_OPTIONS = ['Last 1 Month', 'Last 3 Months', 'Last 6 Months', 'Last 1 Year'];

const STAT_CARDS: { key: TicketStatus; label: string }[] = [
  { key: TICKET_STATUS.OPEN, label: 'Open Tickets' },
  { key: TICKET_STATUS.IN_PROGRESS, label: 'In-Progress Tickets' },
  { key: TICKET_STATUS.CLOSED, label: 'Closed Tickets' },
];

export default function TicketsPage({ statusFilter }: TicketsPageProps) {
  const router = useRouter();
  const [searchTerm, setSearchTerm] = useState('');
  const [duration, setDuration] = useState(DURATION_OPTIONS[2]);
  const [showCreate, setShowCreate] = useState(false);

  const listQuery = useGetTicketsQuery({
    status: statusFilter ? toApiStatus(statusFilter) : undefined,
    search: searchTerm.trim() || undefined,
    page: 1,
    limit: 50,
  });

  const openStats = useGetTicketsQuery({ status: 'OPEN', page: 1, limit: 1 });
  const inProgressStats = useGetTicketsQuery({ status: 'IN_PROGRESS', page: 1, limit: 1 });
  const closedStats = useGetTicketsQuery({ status: 'CLOSED', page: 1, limit: 1 });

  const stats: Record<TicketStatus, number> = {
    [TICKET_STATUS.OPEN]: openStats.data?.total ?? 0,
    [TICKET_STATUS.IN_PROGRESS]: inProgressStats.data?.total ?? 0,
    [TICKET_STATUS.CLOSED]: closedStats.data?.total ?? 0,
  };

  const tickets = listQuery.data?.tickets ?? [];

  function handleStatCardClick(key: TicketStatus) {
    if (statusFilter === key) {
      router.push('/tickets');
    } else {
      router.push(`/tickets/status/${TICKET_STATUS_SLUG[key]}`);
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <div className={styles.titleGroup}>
          <button
            type="button"
            className={styles.backButton}
            onClick={() => router.back()}
            aria-label="Go back"
          >
            &#8249;
          </button>
          <h1 className={styles.pageTitle}>My Tickets</h1>
        </div>
        <div className={styles.durationWrapper}>
          <span className={styles.durationLabel}>Select Duration</span>
          <select
            className={styles.durationSelect}
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            aria-label="Select duration"
          >
            {DURATION_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className={styles.statsRow}>
        {STAT_CARDS.map(({ key, label }) => (
          <StatCard
            key={key}
            count={stats[key]}
            label={label}
            isActive={statusFilter === key}
            onClick={() => handleStatCardClick(key)}
          />
        ))}
      </div>

      <div className={styles.searchWrapper}>
        <input
          type="search"
          className={styles.searchInput}
          placeholder="Search here"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Search tickets"
        />
        <button
          type="button"
          className={styles.backButton}
          onClick={() => setShowCreate((prev) => !prev)}
          aria-expanded={showCreate}
        >
          {showCreate ? 'Hide form' : 'New ticket'}
        </button>
      </div>

      {showCreate && <CreateTicketForm />}

      <div className={styles.ticketList}>
        {listQuery.isLoading && <p className={styles.empty}>Loading tickets…</p>}
        {listQuery.isError && <p className={styles.empty}>Failed to load tickets.</p>}
        {!listQuery.isLoading && !listQuery.isError && tickets.length === 0 && (
          <p className={styles.empty}>No tickets found.</p>
        )}
        {!listQuery.isLoading &&
          !listQuery.isError &&
          tickets.map((ticket) => {
            const item = ticketRowToListItem(ticket);
            return (
              <TicketListItem
                key={item.id}
                id={item.id}
                category={item.category}
                title={item.title}
                createdAt={item.createdAt}
              />
            );
          })}
      </div>
    </div>
  );
}

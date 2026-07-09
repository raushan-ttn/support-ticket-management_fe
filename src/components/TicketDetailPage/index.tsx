'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import TicketDetailCard from '@/components/common/TicketDetailCard';
import TicketStats from './dependencies/TicketStats';
import { fromApiStatus, ticketRowToDetailItem } from '@/lib/ticket-mappers';
import { useGetTicketByIdQuery, useGetTicketsQuery } from '@/services/ticket-api';
import { TICKET_STATUS_SLUG, type TicketStatus } from '@/types/ticket';
import styles from './ticket-detail-page.module.scss';

interface TicketDetailPageProps {
  readonly ticketId: string;
}

const DURATION_OPTIONS = ['Last 1 Month', 'Last 3 Months', 'Last 6 Months', 'Last 1 Year'];

export default function TicketDetailPage({ ticketId }: TicketDetailPageProps) {
  const router = useRouter();
  const [duration, setDuration] = useState(DURATION_OPTIONS[2]);

  const listQuery = useGetTicketsQuery({ page: 1, limit: 100 });
  const ticketQuery = useGetTicketByIdQuery(ticketId, { skip: !ticketId });

  const openStats = useGetTicketsQuery({ status: 'OPEN', page: 1, limit: 1 });
  const inProgressStats = useGetTicketsQuery({ status: 'IN_PROGRESS', page: 1, limit: 1 });
  const closedStats = useGetTicketsQuery({ status: 'CLOSED', page: 1, limit: 1 });

  const ticketIds = useMemo(
    () => listQuery.data?.tickets.map((t) => t.id) ?? [ticketId],
    [listQuery.data?.tickets, ticketId],
  );

  const selectedIdx = Math.max(0, ticketIds.indexOf(ticketId));
  const selectedTicket = ticketQuery.data ? ticketRowToDetailItem(ticketQuery.data) : null;
  const activeStatus = ticketQuery.data ? fromApiStatus(ticketQuery.data.status) : undefined;

  const stats = {
    open: openStats.data?.total ?? 0,
    inProgress: inProgressStats.data?.total ?? 0,
    closed: closedStats.data?.total ?? 0,
  };

  function handlePrev() {
    if (selectedIdx <= 0) return;
    const prevId = ticketIds[selectedIdx - 1];
    if (!prevId) return;
    router.push(`/tickets/${prevId}`);
  }

  function handleNext() {
    if (selectedIdx >= ticketIds.length - 1) return;
    const nextId = ticketIds[selectedIdx + 1];
    if (!nextId) return;
    router.push(`/tickets/${nextId}`);
  }

  function handleSelectTicket(idx: number) {
    const id = ticketIds[idx];
    if (!id) return;
    router.push(`/tickets/${id}`);
  }

  function handleStatSelect(status: TicketStatus) {
    router.push(`/tickets/status/${TICKET_STATUS_SLUG[status]}`);
  }

  return (
    <div className={styles.page}>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>My Tickets</h1>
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

      <TicketStats stats={stats} active={activeStatus} onSelect={handleStatSelect} />

      {ticketQuery.isLoading && <p className={styles.empty}>Loading ticket…</p>}
      {ticketQuery.isError && (
        <p className={styles.empty}>
          Failed to load ticket. <Link href="/tickets">Back to tickets</Link>
        </p>
      )}
      {!ticketQuery.isLoading && !ticketQuery.isError && !selectedTicket && (
        <p className={styles.empty}>No ticket found.</p>
      )}
      {selectedTicket && (
        <TicketDetailCard
          ticket={selectedTicket}
          ticketIds={ticketIds}
          selectedIdx={selectedIdx}
          onPrev={handlePrev}
          onNext={handleNext}
          onSelectTicket={handleSelectTicket}
        />
      )}
    </div>
  );
}

'use client';

import TicketListItem from '@/components/common/TicketListItem';
import { ticketRowToListItem } from '@/lib/ticket-mappers';
import { useGetTicketsQuery, type TicketsQuery } from '@/services/ticket-api';

interface Props {
  readonly filters: TicketsQuery;
}

export default function TicketList({ filters }: Props) {
  const { data, isLoading, isError } = useGetTicketsQuery(filters);

  if (isLoading) return <p className="text-sm text-zinc-500">Loading tickets…</p>;
  if (isError) return <p className="text-sm text-red-500">Failed to load tickets.</p>;

  const tickets = data?.tickets ?? [];

  return (
    <ul className="divide-y divide-zinc-200 rounded-lg border border-zinc-200 bg-white">
      {tickets.map((ticket) => {
        const item = ticketRowToListItem(ticket);
        return (
          <li key={item.id} className="px-2 py-1">
            <TicketListItem
              id={item.id}
              category={item.category}
              title={item.title}
              createdAt={item.createdAt}
            />
          </li>
        );
      })}
      {tickets.length === 0 && (
        <li className="px-4 py-6 text-center text-sm text-zinc-400">No tickets found.</li>
      )}
    </ul>
  );
}

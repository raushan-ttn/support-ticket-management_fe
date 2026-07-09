import type { TicketListItemData } from '@/components/common/TicketListItem';
import type { TicketDetailItem } from '@/components/common/TicketDetailCard/dependencies/TicketDetail';
import {
  TICKET_STATUS,
  type ApiTicketPriority,
  type ApiTicketStatus,
  type TicketRow,
  type TicketStatus,
} from '@/types/ticket';

/** Map UI filter status → primary API status for list queries. */
export function toApiStatus(uiStatus: TicketStatus): ApiTicketStatus {
  switch (uiStatus) {
    case TICKET_STATUS.OPEN:
      return 'OPEN';
    case TICKET_STATUS.IN_PROGRESS:
      return 'IN_PROGRESS';
    case TICKET_STATUS.CLOSED:
      return 'CLOSED';
    default:
      return 'OPEN';
  }
}

/**
 * Map API status → UI stat-card key.
 * RESOLVED and CANCELLED collapse into the Closed card.
 */
export function fromApiStatus(apiStatus: ApiTicketStatus): TicketStatus {
  switch (apiStatus) {
    case 'OPEN':
      return TICKET_STATUS.OPEN;
    case 'IN_PROGRESS':
      return TICKET_STATUS.IN_PROGRESS;
    case 'RESOLVED':
    case 'CLOSED':
    case 'CANCELLED':
      return TICKET_STATUS.CLOSED;
    default:
      return TICKET_STATUS.OPEN;
  }
}

export function formatApiStatusLabel(status: ApiTicketStatus): string {
  return status
    .split('_')
    .map((part) => part.charAt(0) + part.slice(1).toLowerCase())
    .join(' ');
}

export function formatApiPriorityLabel(priority: ApiTicketPriority): string {
  return priority.charAt(0) + priority.slice(1).toLowerCase();
}

export function ticketRowToListItem(row: TicketRow): TicketListItemData {
  return {
    id: row.id,
    category: row.type ?? 'General',
    title: row.title,
    createdAt: row.createdAt,
  };
}

export function ticketRowToDetailItem(row: TicketRow): TicketDetailItem {
  return {
    id: row.id,
    title: row.title,
    description: row.description,
    status: formatApiStatusLabel(row.status),
    type: row.type ?? '—',
    subType: row.subType ?? '—',
    assignee: row.assignedTo,
    createdAt: row.createdAt,
    apiStatus: row.status,
    assignedToId: row.assignedTo,
    attachments: row.attachments.filter((attachment) => attachment.commentId === null),
  };
}

'use client';

import { useState } from 'react';
import { useAppSelector } from '@/lib/store/hooks';
import { useAssignTicketMutation, useUpdateTicketStatusMutation } from '@/services/ticket-api';
import { apiTicketStatusSchema, type ApiTicketStatus, type AttachmentRow } from '@/types/ticket';
import { formatApiStatusLabel } from '@/lib/ticket-mappers';
import styles from './ticket-detail.module.scss';

export interface TicketDetailItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly status: string;
  readonly type: string;
  readonly subType: string;
  readonly assignee: string;
  readonly createdAt: string;
  readonly apiStatus: ApiTicketStatus;
  readonly assignedToId: string;
  readonly attachments: readonly AttachmentRow[];
}

function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function isImageMimeType(mimeType: string): boolean {
  return mimeType.startsWith('image/');
}

function resolveAttachmentUrl(url: string): string {
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('blob:')) {
    return url;
  }
  const base = process.env.NEXT_PUBLIC_API_BASE_URL ?? '';
  if (url.startsWith('/')) return `${base}${url}`;
  return `${base}/${url}`;
}

interface TicketDetailProps {
  readonly ticket: TicketDetailItem;
}

function formatCreatedAt(iso: string): string {
  const date = new Date(iso);
  const formatted = new Intl.DateTimeFormat('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date);

  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffWeeks = Math.floor(diffMs / (1000 * 60 * 60 * 24 * 7));
  const relative = diffWeeks > 0 ? ` (${diffWeeks} w)` : '';

  return `${formatted}${relative}`;
}

const STATUS_OPTIONS = apiTicketStatusSchema.options;

function AssignControls({
  ticketId,
  assignedToId,
}: {
  readonly ticketId: string;
  readonly assignedToId: string;
}) {
  const [assigneeInput, setAssigneeInput] = useState(assignedToId);
  const [assignTicket, { isLoading: isAssigning }] = useAssignTicketMutation();
  const [actionError, setActionError] = useState<string | null>(null);

  async function handleAssign() {
    const trimmed = assigneeInput.trim();
    if (!trimmed) return;
    setActionError(null);
    try {
      await assignTicket({ id: ticketId, assignedTo: trimmed }).unwrap();
    } catch (error) {
      const message =
        typeof error === 'object' && error !== null && 'data' in error
          ? String((error as { data: unknown }).data)
          : 'Failed to assign ticket';
      setActionError(message);
    }
  }

  return (
    <>
      <div className={styles.assignRow}>
        <input
          className={styles.control}
          value={assigneeInput}
          onChange={(e) => setAssigneeInput(e.target.value)}
          placeholder="Assignee UUID"
          aria-label="Assignee user ID"
        />
        <button
          type="button"
          className={styles.assignButton}
          onClick={() => void handleAssign()}
          disabled={isAssigning || assigneeInput.trim() === assignedToId}
        >
          {isAssigning ? 'Saving…' : 'Assign'}
        </button>
      </div>
      {actionError && (
        <p className={styles.error} role="alert">
          {actionError}
        </p>
      )}
    </>
  );
}

export default function TicketDetail({ ticket }: TicketDetailProps) {
  const user = useAppSelector((state) => state.auth.user);
  const isAdmin = user?.role === 'ADMIN';
  const [updateStatus, { isLoading: isUpdatingStatus }] = useUpdateTicketStatusMutation();
  const [statusError, setStatusError] = useState<string | null>(null);

  async function handleStatusChange(nextStatus: ApiTicketStatus) {
    setStatusError(null);
    try {
      await updateStatus({ id: ticket.id, status: nextStatus }).unwrap();
    } catch (error) {
      const message =
        typeof error === 'object' && error !== null && 'data' in error
          ? String((error as { data: unknown }).data)
          : 'Failed to update status';
      setStatusError(message);
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.section}>
        <div className={styles.row}>
          <span className={styles.label}>Title</span>
          <span className={styles.value}>{ticket.title}</span>
        </div>

        <div className={styles.row}>
          <span className={styles.label}>Description</span>
          <p className={styles.description}>{ticket.description}</p>
        </div>

        <div className={styles.row}>
          <span className={styles.label}>Created on</span>
          <span className={styles.value}>{formatCreatedAt(ticket.createdAt)}</span>
        </div>

        <div className={styles.row}>
          <span className={styles.label}>Attachments</span>
          {ticket.attachments.length === 0 ? (
            <span className={styles.value}>None</span>
          ) : (
            <ul className={styles.attachmentList}>
              {ticket.attachments.map((attachment) => {
                const href = resolveAttachmentUrl(attachment.url);
                return (
                  <li key={attachment.id} className={styles.attachmentItem}>
                    {isImageMimeType(attachment.mimeType) ? (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.attachmentThumbLink}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element -- remote attachment URL */}
                        <img
                          src={href}
                          alt={attachment.filename}
                          className={styles.attachmentThumb}
                          width={72}
                          height={72}
                        />
                      </a>
                    ) : null}
                    <div className={styles.attachmentMeta}>
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={styles.attachmentName}
                      >
                        {attachment.filename}
                      </a>
                      <span className={styles.attachmentSize}>
                        {formatFileSize(attachment.sizeBytes)}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      <div className={styles.actionables}>
        <h4 className={styles.actionablesHeading}>Actionables</h4>

        <div className={styles.row}>
          <span className={styles.label}>Type</span>
          <span className={styles.value}>{ticket.type}</span>
        </div>

        <div className={styles.row}>
          <span className={styles.label}>Sub-Type</span>
          <span className={styles.value}>{ticket.subType}</span>
        </div>

        <div className={styles.row}>
          <span className={styles.label}>Status</span>
          <select
            className={styles.control}
            value={ticket.apiStatus}
            disabled={isUpdatingStatus}
            onChange={(e) => handleStatusChange(e.target.value as ApiTicketStatus)}
            aria-label="Update ticket status"
          >
            {STATUS_OPTIONS.map((status) => (
              <option key={status} value={status}>
                {formatApiStatusLabel(status)}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.row}>
          <span className={styles.label}>Assignee</span>
          {isAdmin ? (
            <AssignControls
              key={ticket.id}
              ticketId={ticket.id}
              assignedToId={ticket.assignedToId}
            />
          ) : (
            <span className={styles.value}>{ticket.assignee}</span>
          )}
        </div>

        {statusError && (
          <p className={styles.error} role="alert">
            {statusError}
          </p>
        )}
      </div>
    </div>
  );
}

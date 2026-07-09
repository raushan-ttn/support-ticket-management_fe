import CommentSection from '@/components/common/CommentSection';
import TicketDetail, { type TicketDetailItem } from './dependencies/TicketDetail';
import styles from './ticket-detail-card.module.scss';

interface TicketDetailCardProps {
  readonly ticket: TicketDetailItem;
  readonly ticketIds: string[];
  readonly selectedIdx: number;
  readonly onPrev: () => void;
  readonly onNext: () => void;
  readonly onSelectTicket: (idx: number) => void;
}

function shortId(id: string): string {
  return id.length > 8 ? id.slice(0, 8) : id;
}

export default function TicketDetailCard({
  ticket,
  ticketIds,
  selectedIdx,
  onPrev,
  onNext,
  onSelectTicket,
}: TicketDetailCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.navHeader}>
        <div className={styles.navLeft}>
          <button
            type="button"
            className={styles.navArrow}
            onClick={onPrev}
            disabled={selectedIdx === 0}
            aria-label="Previous ticket"
          >
            &#8249;
          </button>

          <div className={styles.ticketIdWrapper}>
            <span className={styles.ticketIdLabel}>Ticket ID -</span>
            <select
              className={styles.ticketSelect}
              value={selectedIdx}
              onChange={(e) => onSelectTicket(Number(e.target.value))}
              aria-label="Select ticket"
            >
              {ticketIds.map((id, idx) => (
                <option key={id} value={idx}>
                  #{shortId(id)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className={styles.navRight}>
          <button
            type="button"
            className={styles.navArrow}
            onClick={onPrev}
            disabled={selectedIdx === 0}
            aria-label="Previous ticket"
          >
            &#8249;
          </button>
          <button
            type="button"
            className={styles.navArrow}
            onClick={onNext}
            disabled={selectedIdx === ticketIds.length - 1}
            aria-label="Next ticket"
          >
            &#8250;
          </button>
        </div>
      </div>

      <div className={styles.body}>
        <div className={styles.leftPanel}>
          <TicketDetail ticket={ticket} />
        </div>
        <div className={styles.divider} aria-hidden="true" />
        <div className={styles.rightPanel}>
          <CommentSection ticketId={ticket.id} />
        </div>
      </div>
    </div>
  );
}

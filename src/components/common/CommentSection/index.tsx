'use client';

import { useState } from 'react';
import Comment from './dependencies/Comment';
import { useCreateCommentMutation, useGetCommentsQuery } from '@/services/comment-api';
import styles from './comment-section.module.scss';

interface CommentSectionProps {
  readonly ticketId: string;
}

export default function CommentSection({ ticketId }: CommentSectionProps) {
  const { data: comments = [], isLoading, isError } = useGetCommentsQuery(ticketId);
  const [createComment, { isLoading: isSending }] = useCreateCommentMutation();
  const [inputValue, setInputValue] = useState('');
  const [sendError, setSendError] = useState<string | null>(null);

  async function handleSend() {
    const trimmed = inputValue.trim();
    if (!trimmed || isSending) return;

    setSendError(null);
    try {
      await createComment({ ticketId, message: trimmed }).unwrap();
      setInputValue('');
    } catch (error) {
      const message =
        typeof error === 'object' && error !== null && 'data' in error
          ? String((error as { data: unknown }).data)
          : 'Failed to send comment';
      setSendError(message);
    }
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      void handleSend();
    }
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.commentList} role="list">
        {isLoading && <p className={styles.empty}>Loading comments…</p>}
        {isError && <p className={styles.empty}>Failed to load comments.</p>}
        {!isLoading && !isError && comments.length === 0 && (
          <p className={styles.empty}>No comments yet.</p>
        )}
        {comments.map((comment) => (
          <div key={comment.id} role="listitem">
            <Comment
              comment={{
                id: comment.id,
                ticketId: comment.ticketId,
                authorName: comment.createdByName,
                content: comment.message,
                createdAt: comment.createdAt,
              }}
            />
          </div>
        ))}
      </div>

      {sendError && (
        <p className={styles.empty} role="alert">
          {sendError}
        </p>
      )}

      <div className={styles.inputRow}>
        <textarea
          className={styles.input}
          placeholder="Add Comment..."
          value={inputValue}
          onChange={(event) => setInputValue(event.target.value)}
          onKeyDown={handleKeyDown}
          rows={1}
          aria-label="Add a comment"
          disabled={isSending}
        />
        <button
          type="button"
          className={styles.sendButton}
          onClick={() => void handleSend()}
          aria-label="Send comment"
          disabled={!inputValue.trim() || isSending}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>
    </div>
  );
}

import { z } from 'zod';
import { attachmentRowSchema } from '@/types/ticket';

export const commentRowSchema = z.object({
  id: z.string().uuid(),
  ticketId: z.string().uuid(),
  message: z.string(),
  createdBy: z.string().uuid(),
  createdByName: z.string(),
  createdAt: z.string(),
  attachments: z.array(attachmentRowSchema),
});

export type CommentRow = z.infer<typeof commentRowSchema>;

export const createCommentSchema = z.object({
  message: z.string().trim().min(1, 'Message is required'),
});

export type CreateCommentFormValues = z.infer<typeof createCommentSchema>;

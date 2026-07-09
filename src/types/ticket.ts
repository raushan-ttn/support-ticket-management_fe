import { z } from 'zod';
import { isValidTypeSubTypePair } from '@/constants/ticket-categories';

/** UI status keys used by stat cards and route filters. */
export const TICKET_STATUS = {
  OPEN: 'open',
  IN_PROGRESS: 'inProgress',
  CLOSED: 'closed',
} as const;

export type TicketStatus = (typeof TICKET_STATUS)[keyof typeof TICKET_STATUS];

export const TICKET_STATUS_SLUG = {
  [TICKET_STATUS.OPEN]: 'open',
  [TICKET_STATUS.IN_PROGRESS]: 'in-progress',
  [TICKET_STATUS.CLOSED]: 'closed',
} as const satisfies Record<TicketStatus, string>;

export type TicketStatusSlug = (typeof TICKET_STATUS_SLUG)[keyof typeof TICKET_STATUS_SLUG];

export const TICKET_STATUS_FROM_SLUG: Record<TicketStatusSlug, TicketStatus> = {
  open: TICKET_STATUS.OPEN,
  'in-progress': TICKET_STATUS.IN_PROGRESS,
  closed: TICKET_STATUS.CLOSED,
};

const VALID_SLUGS = Object.values(TICKET_STATUS_SLUG) as readonly string[];

export function isTicketStatusSlug(value: string): value is TicketStatusSlug {
  return VALID_SLUGS.includes(value);
}

export function toTicketStatus(value: unknown): TicketStatus | undefined {
  if (typeof value !== 'string') return undefined;
  const allowed = Object.values(TICKET_STATUS) as readonly string[];
  return allowed.includes(value) ? (value as TicketStatus) : undefined;
}

export interface TicketStats {
  readonly open: number;
  readonly inProgress: number;
  readonly closed: number;
}

/** Backend API enums (Swagger TicketRow). */
export const apiTicketStatusSchema = z.enum([
  'OPEN',
  'IN_PROGRESS',
  'RESOLVED',
  'CLOSED',
  'CANCELLED',
]);

export const apiTicketPrioritySchema = z.enum(['LOW', 'MEDIUM', 'HIGH', 'URGENT']);

export type ApiTicketStatus = z.infer<typeof apiTicketStatusSchema>;
export type ApiTicketPriority = z.infer<typeof apiTicketPrioritySchema>;

export const attachmentRowSchema = z.object({
  id: z.string().uuid(),
  ticketId: z.string().uuid(),
  commentId: z.string().uuid().nullable(),
  filename: z.string(),
  mimeType: z.string(),
  sizeBytes: z.number().int().nonnegative(),
  uploadedBy: z.string().uuid(),
  createdAt: z.string(),
  url: z.string(),
});

export type AttachmentRow = z.infer<typeof attachmentRowSchema>;

export const ticketRowSchema = z.object({
  id: z.string().uuid(),
  title: z.string(),
  description: z.string(),
  type: z.string().nullable(),
  subType: z.string().nullable(),
  priority: apiTicketPrioritySchema,
  status: apiTicketStatusSchema,
  assignedTo: z.string().uuid(),
  createdBy: z.string().uuid(),
  createdAt: z.string(),
  updatedAt: z.string(),
  attachments: z.array(attachmentRowSchema),
});

export type TicketRow = z.infer<typeof ticketRowSchema>;

export const ticketListResultSchema = z.object({
  tickets: z.array(ticketRowSchema),
  total: z.number().int().nonnegative(),
  page: z.number().int().positive(),
  limit: z.number().int().positive(),
});

export type TicketListResult = z.infer<typeof ticketListResultSchema>;

export const createTicketSchema = z
  .object({
    title: z
      .string()
      .trim()
      .min(1, 'Title is required')
      .max(500, 'Title must be 500 characters or fewer'),
    description: z.string().trim().min(1, 'Description is required'),
    priority: apiTicketPrioritySchema,
    type: z.string().trim().min(1, 'Type is required').max(100),
    subType: z.string().trim().min(1, 'Sub-type is required').max(100),
  })
  .refine((data) => isValidTypeSubTypePair(data.type, data.subType), {
    message: 'Sub-type is not valid for the selected type',
    path: ['subType'],
  });

export type CreateTicketFormValues = z.infer<typeof createTicketSchema>;

export const updateTicketSchema = z
  .object({
    title: z.string().trim().min(1).max(500).optional(),
    description: z.string().trim().min(1).optional(),
    priority: apiTicketPrioritySchema.optional(),
    type: z.string().trim().max(100).nullable().optional(),
    subType: z.string().trim().max(100).nullable().optional(),
  })
  .refine((data) => Object.keys(data).length > 0, { message: 'At least one field required' });

export const statusTransitionSchema = z.object({
  status: apiTicketStatusSchema,
});

export type StatusTransitionPayload = z.infer<typeof statusTransitionSchema>;

export const assignTicketSchema = z.object({
  assignedTo: z.string().uuid('assignedTo must be a valid UUID'),
});

export type AssignTicketPayload = z.infer<typeof assignTicketSchema>;

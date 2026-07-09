import { API_ENDPOINTS } from '@/constants/api-endpoints';
import { unwrapApiData } from '@/lib/unwrap-api-data';
import { baseApi } from '@/services/baseApi';
import {
  assignTicketSchema,
  createTicketSchema,
  statusTransitionSchema,
  ticketListResultSchema,
  ticketRowSchema,
  type ApiTicketPriority,
  type ApiTicketStatus,
  type AssignTicketPayload,
  type CreateTicketFormValues,
  type StatusTransitionPayload,
  type TicketListResult,
  type TicketRow,
} from '@/types/ticket';

export type { TicketRow, TicketListResult, ApiTicketPriority, ApiTicketStatus };

export interface TicketsQuery {
  page?: number;
  limit?: number;
  status?: ApiTicketStatus;
  priority?: ApiTicketPriority;
  search?: string;
  assignedTo?: string;
  type?: string;
  sortBy?: 'createdAt' | 'updatedAt' | 'priority';
  order?: 'asc' | 'desc';
}

export interface CreateTicketPayload extends CreateTicketFormValues {
  files?: File[];
}

export interface UpdateTicketPayload {
  id: string;
  title?: string;
  description?: string;
  priority?: ApiTicketPriority;
  type?: string | null;
  subType?: string | null;
  files?: File[];
}

export interface UpdateTicketStatusArgs {
  id: string;
  status: ApiTicketStatus;
}

export interface AssignTicketArgs {
  id: string;
  assignedTo: string;
}

function parseTicketRow(response: unknown): TicketRow {
  return ticketRowSchema.parse(unwrapApiData(response));
}

function parseTicketList(response: unknown): TicketListResult {
  const unwrapped = unwrapApiData(response);
  return ticketListResultSchema.parse(unwrapped);
}

export const ticketApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getTickets: builder.query<TicketListResult, TicketsQuery | void>({
      query: (params = {}) => ({
        url: API_ENDPOINTS.TICKETS.LIST,
        params: { ...params },
      }),
      transformResponse: (response: unknown) => parseTicketList(response),
      providesTags: (result) => {
        const tickets = result?.tickets ?? [];
        return [
          ...tickets.map(({ id }) => ({ type: 'Ticket' as const, id })),
          { type: 'Ticket', id: 'LIST' },
        ];
      },
    }),

    getTicketById: builder.query<TicketRow, string>({
      query: (id) => ({ url: API_ENDPOINTS.TICKETS.BY_ID(id) }),
      transformResponse: (response: unknown) => parseTicketRow(response),
      providesTags: (_result, _err, id) => [{ type: 'Ticket', id }],
    }),

    createTicket: builder.mutation<TicketRow, CreateTicketPayload>({
      query: ({ files, ...rest }) => {
        const payload = createTicketSchema.parse(rest);
        if (files?.length) {
          const body = new FormData();
          Object.entries(payload).forEach(([key, value]) => {
            if (value !== undefined) body.append(key, String(value));
          });
          files.forEach((file) => body.append('files', file));
          return { url: API_ENDPOINTS.TICKETS.CREATE, method: 'POST', body };
        }
        return { url: API_ENDPOINTS.TICKETS.CREATE, method: 'POST', body: payload };
      },
      transformResponse: (response: unknown) => parseTicketRow(response),
      invalidatesTags: [{ type: 'Ticket', id: 'LIST' }],
    }),

    updateTicket: builder.mutation<TicketRow, UpdateTicketPayload>({
      query: ({ id, files, ...patch }) => {
        if (files?.length) {
          const body = new FormData();
          Object.entries(patch).forEach(([key, value]) => {
            if (value !== undefined && value !== null) body.append(key, String(value));
          });
          files.forEach((file) => body.append('files', file));
          return { url: API_ENDPOINTS.TICKETS.UPDATE(id), method: 'PATCH', body };
        }
        return { url: API_ENDPOINTS.TICKETS.UPDATE(id), method: 'PATCH', body: patch };
      },
      transformResponse: (response: unknown) => parseTicketRow(response),
      invalidatesTags: (_result, _err, { id }) => [
        { type: 'Ticket', id },
        { type: 'Ticket', id: 'LIST' },
      ],
    }),

    updateTicketStatus: builder.mutation<TicketRow, UpdateTicketStatusArgs>({
      query: ({ id, status }) => {
        const body: StatusTransitionPayload = statusTransitionSchema.parse({ status });
        return {
          url: API_ENDPOINTS.TICKETS.STATUS(id),
          method: 'PATCH',
          body,
        };
      },
      transformResponse: (response: unknown) => parseTicketRow(response),
      invalidatesTags: (_result, _err, { id }) => [
        { type: 'Ticket', id },
        { type: 'Ticket', id: 'LIST' },
      ],
    }),

    assignTicket: builder.mutation<TicketRow, AssignTicketArgs>({
      query: ({ id, assignedTo }) => {
        const body: AssignTicketPayload = assignTicketSchema.parse({ assignedTo });
        return {
          url: API_ENDPOINTS.TICKETS.ASSIGN(id),
          method: 'POST',
          body,
        };
      },
      transformResponse: (response: unknown) => parseTicketRow(response),
      invalidatesTags: (_result, _err, { id }) => [
        { type: 'Ticket', id },
        { type: 'Ticket', id: 'LIST' },
      ],
    }),
  }),
});

export const {
  useGetTicketsQuery,
  useGetTicketByIdQuery,
  useCreateTicketMutation,
  useUpdateTicketMutation,
  useUpdateTicketStatusMutation,
  useAssignTicketMutation,
} = ticketApi;

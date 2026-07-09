import { API_ENDPOINTS } from '@/constants/api-endpoints';
import { unwrapApiData } from '@/lib/unwrap-api-data';
import { baseApi } from '@/services/baseApi';
import {
  commentRowSchema,
  createCommentSchema,
  type CommentRow,
  type CreateCommentFormValues,
} from '@/types/comment';
import { z } from 'zod';

export type { CommentRow };

export interface CreateCommentPayload extends CreateCommentFormValues {
  ticketId: string;
  files?: File[];
}

function parseCommentList(response: unknown): CommentRow[] {
  const unwrapped = unwrapApiData(response);
  return z.array(commentRowSchema).parse(unwrapped);
}

function parseCommentRow(response: unknown): CommentRow {
  return commentRowSchema.parse(unwrapApiData(response));
}

export const commentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getComments: builder.query<CommentRow[], string>({
      query: (ticketId) => ({ url: API_ENDPOINTS.COMMENTS.LIST(ticketId) }),
      transformResponse: (response: unknown) => parseCommentList(response),
      providesTags: (result, _err, ticketId) => [
        ...(result ?? []).map(({ id }) => ({ type: 'Comment' as const, id })),
        { type: 'Comment', id: `LIST-${ticketId}` },
      ],
    }),

    createComment: builder.mutation<CommentRow, CreateCommentPayload>({
      query: ({ ticketId, files, ...rest }) => {
        const payload = createCommentSchema.parse(rest);
        if (files?.length) {
          const body = new FormData();
          body.append('message', payload.message);
          files.forEach((file) => body.append('files', file));
          return { url: API_ENDPOINTS.COMMENTS.CREATE(ticketId), method: 'POST', body };
        }
        return {
          url: API_ENDPOINTS.COMMENTS.CREATE(ticketId),
          method: 'POST',
          body: payload,
        };
      },
      transformResponse: (response: unknown) => parseCommentRow(response),
      invalidatesTags: (_result, _err, { ticketId }) => [
        { type: 'Comment', id: `LIST-${ticketId}` },
      ],
    }),

    getCommentById: builder.query<CommentRow, { ticketId: string; commentId: string }>({
      query: ({ ticketId, commentId }) => ({
        url: API_ENDPOINTS.COMMENTS.GET_SINGLE(ticketId, commentId),
      }),
      transformResponse: (response: unknown) => parseCommentRow(response),
      providesTags: (_result, _err, { commentId }) => [{ type: 'Comment', id: commentId }],
    }),
  }),
});

export const { useGetCommentsQuery, useCreateCommentMutation, useGetCommentByIdQuery } = commentApi;

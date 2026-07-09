import { API_ENDPOINTS } from '@/constants/api-endpoints';
import { baseApi } from '@/services/baseApi';

export interface AttachmentIds {
  ticketId: string;
  attachmentId: string;
}

export const attachmentApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    downloadAttachment: builder.query<unknown, AttachmentIds>({
      query: ({ ticketId, attachmentId }) => ({
        url: API_ENDPOINTS.ATTACHMENTS.DOWNLOAD(ticketId, attachmentId),
      }),
    }),

    deleteAttachment: builder.mutation<void, AttachmentIds>({
      query: ({ ticketId, attachmentId }) => ({
        url: API_ENDPOINTS.ATTACHMENTS.DELETE(ticketId, attachmentId),
        method: 'DELETE',
      }),
      invalidatesTags: (_result, _err, { ticketId }) => [
        { type: 'Ticket', id: ticketId },
        { type: 'Attachment', id: 'LIST' },
      ],
    }),
  }),
});

export const { useLazyDownloadAttachmentQuery, useDeleteAttachmentMutation } = attachmentApi;

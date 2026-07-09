export const API_VERSION = '/api/v1';

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: `${API_VERSION}/auth/login`,
    ME: `${API_VERSION}/auth/me`,
  },
  TICKETS: {
    /** GET list · POST create */
    LIST: `${API_VERSION}/tickets`,
    CREATE: `${API_VERSION}/tickets`,
    /** GET detail · PATCH update */
    BY_ID: (id: number | string) => `${API_VERSION}/tickets/${id}`,
    UPDATE: (id: number | string) => `${API_VERSION}/tickets/${id}`,
    STATUS: (id: number | string) => `${API_VERSION}/tickets/${id}/status`,
    ASSIGN: (id: number | string) => `${API_VERSION}/tickets/${id}/assign`,
  },
  COMMENTS: {
    /** GET list · POST create */
    BY_TICKET: (ticketId: number | string) => `${API_VERSION}/tickets/${ticketId}/comments`,
    LIST: (ticketId: number | string) => `${API_VERSION}/tickets/${ticketId}/comments`,
    CREATE: (ticketId: number | string) => `${API_VERSION}/tickets/${ticketId}/comments`,
    /** GET single comment */
    BY_ID: (ticketId: number | string, commentId: number | string) =>
      `${API_VERSION}/tickets/${ticketId}/comments/${commentId}`,
    GET_SINGLE: (ticketId: number | string, commentId: number | string) =>
      `${API_VERSION}/tickets/${ticketId}/comments/${commentId}`,
  },
  ATTACHMENTS: {
    DOWNLOAD: (ticketId: number | string, attachmentId: number | string) =>
      `${API_VERSION}/tickets/${ticketId}/attachments/${attachmentId}/download`,
    DELETE: (ticketId: number | string, attachmentId: number | string) =>
      `${API_VERSION}/tickets/${ticketId}/attachments/${attachmentId}`,
  },
} as const;

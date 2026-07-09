---
name: Update API Endpoints
overview: Update `@src/constants/api-endpoints.ts` to reflect the complete API structure from the Swagger documentation in the backend, adding missing endpoints for ticket operations, comments, and attachments.
todos:
  - id: update-endpoints-file
    content: Update src/constants/api-endpoints.ts with all missing endpoints from Swagger documentation
    status: completed
  - id: verify-services
    content: Verify that updated endpoints are compatible with existing service files (auth-api, ticket-api, comment-api)
    status: completed
isProject: false
---

## API Endpoints Update Plan

### Current State

The [`src/constants/api-endpoints.ts`](src/constants/api-endpoints.ts) file currently has:

- AUTH: LOGIN, ME
- TICKETS: LIST, BY_ID, STATUS, ASSIGN
- COMMENTS: BY_TICKET, BY_ID

### Backend API Structure (from Swagger)

Based on the backend route files, the complete API includes:

**Auth Endpoints:**

- POST `/auth/login` — Login with credentials
- GET `/auth/me` — Get current user

**Ticket Endpoints:**

- POST `/tickets` — Create ticket (multipart/form-data with optional files)
- GET `/tickets` — List tickets with pagination and filters
- GET `/tickets/{id}` — Get ticket by ID
- PATCH `/tickets/{id}` — Update ticket (multipart/form-data with optional files)
- PATCH `/tickets/{id}/status` — Transition ticket status
- POST `/tickets/{id}/assign` — Assign ticket (ADMIN only)

**Comment Endpoints:**

- POST `/tickets/{ticketId}/comments` — Add comment (multipart/form-data with optional files)
- GET `/tickets/{ticketId}/comments` — List comments for ticket
- GET `/tickets/{ticketId}/comments/{commentId}` — Get single comment

**Attachment Endpoints:**

- GET `/tickets/{ticketId}/attachments/{attachmentId}/download` — Download attachment
- DELETE `/tickets/{ticketId}/attachments/{attachmentId}` — Delete attachment

### Changes Required

1. **Add missing ticket endpoints:**
   - `UPDATE` — For PATCH `/tickets/{id}`
   - `DELETE` — For DELETE `/tickets/{id}` (already used in services but not declared)

2. **Add complete comment endpoints:**
   - `CREATE` — For POST `/tickets/{ticketId}/comments`
   - `LIST` — For GET `/tickets/{ticketId}/comments` (already used but rename for clarity)
   - `GET_SINGLE` — For GET `/tickets/{ticketId}/comments/{commentId}`

3. **Add attachment endpoints:**
   - `DOWNLOAD` — For GET `/tickets/{ticketId}/attachments/{attachmentId}/download`
   - `DELETE` — For DELETE `/tickets/{ticketId}/attachments/{attachmentId}`

4. **Structure improvements:**
   - Keep existing function helpers for dynamic routes (e.g., `BY_ID(id)`)
   - Ensure consistency with backend parameter names (e.g., `assignedTo`, `ticketId` instead of inconsistent naming)
   - Add `CREATE` endpoint for tickets and comments for clarity

### Implementation

The updated file will:

- Maintain the current structure and naming conventions
- Add all missing endpoints based on backend Swagger docs
- Use helper functions for dynamic path segments (ticketId, commentId, attachmentId, etc.)
- Preserve backward compatibility with existing services while adding complete coverage

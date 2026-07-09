import { z } from 'zod';

export const authUserSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  email: z.string().email(),
  role: z.enum(['ADMIN', 'AGENT']),
  status: z.enum(['ACTIVE', 'BLOCKED']),
});

export type AuthUser = z.infer<typeof authUserSchema>;
export type UserRole = AuthUser['role'];

export const loginResponseSchema = z.object({
  token: z.string().min(1),
  user: authUserSchema,
});

export type LoginResponse = z.infer<typeof loginResponseSchema>;

export const loginSchema = z.object({
  email: z.string().email('Valid email required'),
  password: z.string().min(1, 'Password is required'),
});

export type LoginPayload = z.infer<typeof loginSchema>;

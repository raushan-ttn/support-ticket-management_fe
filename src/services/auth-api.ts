import { setAuthCookieAction } from '@/actions/auth-actions';
import { API_ENDPOINTS } from '@/constants/api-endpoints';
import { unwrapApiData } from '@/lib/unwrap-api-data';
import type { AuthUser, LoginPayload, LoginResponse } from '@/types/auth';
import { authUserSchema, loginResponseSchema } from '@/types/auth';
import { baseApi } from '@/services/baseApi';

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse, LoginPayload>({
      query: (body) => ({
        url: API_ENDPOINTS.AUTH.LOGIN,
        method: 'POST',
        body,
        skipAuth: true,
      }),
      transformResponse: (response: unknown): LoginResponse => {
        return loginResponseSchema.parse(unwrapApiData(response));
      },
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          const { data } = await queryFulfilled;
          if (data.token) {
            await setAuthCookieAction(data.token);
          }
        } catch {
          // Login failed — cookie is not set.
        }
      },
    }),

    getMe: builder.query<AuthUser, void>({
      query: () => ({ url: API_ENDPOINTS.AUTH.ME }),
      transformResponse: (response: unknown): AuthUser => {
        return authUserSchema.parse(unwrapApiData(response));
      },
    }),
  }),
});

export const { useLoginMutation, useGetMeQuery, useLazyGetMeQuery } = authApi;

import axios, { type InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "../../features/auth/model/auth.store";
import type { TokenPair } from "../../features/auth/model/auth.model";
import { useNotice } from "../errors/error.store";
import { errorMessage } from "../errors/api-error";
const config = {
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:3000/api",
  timeout: 15000,
};
export const publicApi = axios.create(config);
export const api = axios.create(config);
type AuthConfig = InternalAxiosRequestConfig & {
  _retry?: boolean;
  _generation?: number;
  _sentToken?: string;
};
let flight: { generation: number; promise: Promise<TokenPair> } | null = null;
export function refreshSession(): Promise<TokenPair> {
  const state = useAuthStore.getState();
  const generation = state.generation;
  if (flight?.generation === generation) return flight.promise;
  const refreshToken = state.tokens?.refreshToken;
  if (!refreshToken) return Promise.reject(new Error("No refresh token"));
  const promise = publicApi
    .post<TokenPair>("/auth/refresh", { refreshToken })
    .then(({ data }) => {
      if (useAuthStore.getState().generation !== generation)
        throw new Error("Session changed");
      useAuthStore.getState().rotate(data);
      return data;
    })
    .catch((error) => {
      if (useAuthStore.getState().generation === generation)
        useAuthStore.getState().clear();
      throw error;
    })
    .finally(() => {
      if (flight?.promise === promise) flight = null;
    });
  flight = { generation, promise };
  return promise;
}
api.interceptors.request.use((request: AuthConfig) => {
  const state = useAuthStore.getState();
  request._generation = state.generation;
  request._sentToken = state.tokens?.accessToken;
  if (request._sentToken)
    request.headers.set("Authorization", `Bearer ${request._sentToken}`);
  return request;
});
api.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error) || axios.isCancel(error))
      return Promise.reject(error);
    const request = error.config as AuthConfig | undefined;
    const state = useAuthStore.getState();
    if (
      error.response?.status === 401 &&
      request &&
      request._generation === state.generation &&
      !request.signal?.aborted
    ) {
      if (!request._retry && state.tokens?.refreshToken) {
        request._retry = true;
        try {
          if (request._sentToken === state.tokens.accessToken)
            await refreshSession();
          if (
            useAuthStore.getState().generation !== state.generation ||
            request.signal?.aborted
          )
            return Promise.reject(error);
          return api.request(request);
        } catch (refreshError) {
          useNotice
            .getState()
            .show({
              severity: "error",
              message: "Session expired. Please sign in again.",
            });
          return Promise.reject(refreshError);
        }
      }
      state.clear();
    }
    return Promise.reject(error);
  },
);
// Global error notification for requests using either client is handled by QueryCache/MutationCache.
export { errorMessage };

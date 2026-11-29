import { useMutation } from "@tanstack/react-query";
import { authRepository } from "../repository/auth.repository";
import { useAuthStore } from "../model/auth.store";
import { queryClient } from "../../../core/query/query.client";
import { useNotice } from "../../../core/errors/error.store";
import { refreshSession } from "../../../core/api/axios.client";
import type { TokenPair } from "../model/auth.model";
async function revokeCurrent() {
  const state = useAuthStore.getState();
  if (state.tokens) {
    try {
      await authRepository.logout(state.tokens.refreshToken);
    } catch {
      /* local sign-out still proceeds */
    }
  }
  state.clear();
  queryClient.removeQueries();
}
async function accept(tokens: TokenPair) {
  queryClient.removeQueries();
  useAuthStore.getState().start(tokens);
  try {
    const user = await authRepository.me();
    if (user.role !== "ADMIN")
      throw new Error("This panel is restricted to administrators.");
    useAuthStore.getState().setUser(user);
    return user;
  } catch (error) {
    await revokeCurrent();
    throw error;
  }
}
let bootstrap: Promise<void> | undefined;
export function restoreSession(): Promise<void> {
  if (bootstrap) return bootstrap;
  bootstrap = (async () => {
    try {
      if (useAuthStore.getState().tokens) {
        const user = await authRepository.me();
        if (user.role !== "ADMIN") await revokeCurrent();
        else useAuthStore.getState().setUser(user);
      }
    } catch {
      useAuthStore.getState().clear();
    } finally {
      useAuthStore.getState().finish();
    }
  })();
  return bootstrap;
}
export function useAuthViewModel() {
  const login = useMutation({
    mutationFn: async (dto: Parameters<typeof authRepository.login>[0]) =>
      accept(await authRepository.login(dto)),
  });
  const register = useMutation({
    mutationFn: async (dto: Parameters<typeof authRepository.register>[0]) => {
      const tokens = await authRepository.register(dto);
      try {
        await authRepository.logout(tokens.refreshToken);
      } catch {
        useNotice
          .getState()
          .show({
            severity: "info",
            message:
              "Account created; the temporary session could not be revoked.",
          });
      }
      return true;
    },
  });
  const logout = useMutation({
    mutationFn: async () => {
      await revokeCurrent();
    },
  });
  return { login, register, logout, refresh: refreshSession };
}

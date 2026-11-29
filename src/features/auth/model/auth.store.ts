import { create } from "zustand";
import type { TokenPair, User } from "./auth.model";
// Per-tab persistence for this JSON-token backend. Never store passwords.
const KEY = "commerce-admin-session";
function restore(): TokenPair | null {
  try {
    const value = JSON.parse(sessionStorage.getItem(KEY) || "null");
    return value &&
      typeof value.accessToken === "string" &&
      typeof value.refreshToken === "string"
      ? value
      : null;
  } catch {
    return null;
  }
}
interface AuthState {
  tokens: TokenPair | null;
  user: User | null;
  ready: boolean;
  generation: number;
  start: (tokens: TokenPair) => void;
  rotate: (tokens: TokenPair) => void;
  setUser: (user: User) => void;
  finish: () => void;
  clear: () => void;
}
function save(tokens: TokenPair | null) {
  try {
    if (tokens) sessionStorage.setItem(KEY, JSON.stringify(tokens));
    else sessionStorage.removeItem(KEY);
  } catch {
    /* memory-only fallback */
  }
}
export const useAuthStore = create<AuthState>((set) => ({
  tokens: restore(),
  user: null,
  ready: false,
  generation: 0,
  start: (tokens) => {
    save(tokens);
    set((s) => ({ tokens, user: null, generation: s.generation + 1 }));
  },
  rotate: (tokens) => {
    save(tokens);
    set({ tokens });
  },
  setUser: (user) => set({ user }),
  finish: () => set({ ready: true }),
  clear: () => {
    save(null);
    set((s) => ({
      tokens: null,
      user: null,
      ready: true,
      generation: s.generation + 1,
    }));
  },
}));

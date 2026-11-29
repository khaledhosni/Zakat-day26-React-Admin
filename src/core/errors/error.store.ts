import { create } from "zustand";
interface Notice {
  message: string;
  severity: "error" | "success" | "info";
}
export const useNotice = create<{
  notice: Notice | null;
  show: (notice: Notice) => void;
  close: () => void;
}>((set) => ({
  notice: null,
  show: (notice) => set({ notice }),
  close: () => set({ notice: null }),
}));

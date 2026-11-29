import { api } from "../../../core/api/axios.client";
import type { DashboardSummary } from "../model/dashboard.model";
export const dashboardRepository = {
  summary: async (from: string, signal?: AbortSignal) =>
    (
      await api.get<DashboardSummary>("/dashboard", {
        params: from ? { from } : {},
        signal,
      })
    ).data,
};

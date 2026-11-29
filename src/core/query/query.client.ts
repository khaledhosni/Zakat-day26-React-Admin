import { QueryClient, QueryCache, MutationCache } from "@tanstack/react-query";
import axios from "axios";
import { errorMessage } from "../errors/api-error";
import { useNotice } from "../errors/error.store";
function report(error: unknown) {
  if (!axios.isCancel(error))
    useNotice
      .getState()
      .show({ severity: "error", message: errorMessage(error) });
}
export const queryClient = new QueryClient({
  queryCache: new QueryCache({ onError: report }),
  mutationCache: new MutationCache({ onError: report }),
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: (count, error) =>
        count < 1 &&
        (!axios.isAxiosError(error) ||
          !error.response ||
          error.response.status >= 500),
    },
    mutations: { retry: false },
  },
});

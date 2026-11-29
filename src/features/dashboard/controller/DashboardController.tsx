import { useDashboardViewModel } from "../viewmodel/useDashboardViewModel";
import { DashboardView } from "../view/DashboardView";
import { errorMessage } from "../../../core/errors/api-error";
export function DashboardController() {
  const { from, setFrom, query } = useDashboardViewModel();
  return (
    <DashboardView
      from={from}
      setFrom={setFrom}
      data={query.data}
      loading={query.isPending}
      fetching={query.isFetching}
      error={query.error ? errorMessage(query.error) : undefined}
      refresh={() => void query.refetch()}
    />
  );
}

import { useQuery } from "@tanstack/react-query";
import { useState } from "react";
import { dashboardRepository } from "../repository/dashboard.repository";
export function useDashboardViewModel() {
  const [from, setFrom] = useState("");
  const query = useQuery({
    queryKey: ["dashboard", from],
    queryFn: ({ signal }) => dashboardRepository.summary(from, signal),
  });
  return { from, setFrom, query };
}

import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { useFilterStore } from "../store/useFilterStore";

export function useURLFilters() {
  const [params, setParams] = useSearchParams();
  const { filters, setFilters } = useFilterStore();

  // 🔹 Load from URL
  useEffect(() => {
    const status = params.get("status")?.split(",") || [];
    const priority = params.get("priority")?.split(",") || [];
    const assignee = params.get("assignee")?.split(",") || [];

    setFilters({ status, priority, assignee });
  }, []);

  // 🔹 Sync to URL
  useEffect(() => {
    const newParams: any = {};

    if (filters.status.length)
      newParams.status = filters.status.join(",");
    if (filters.priority.length)
      newParams.priority = filters.priority.join(",");
    if (filters.assignee.length)
      newParams.assignee = filters.assignee.join(",");

    setParams(newParams);
  }, [filters]);

  return filters;
}
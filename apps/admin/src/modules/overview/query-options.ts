import type { AdminOverviewQueryInput } from "@journeyhome/schemas";
import {
  keepPreviousData,
  queryOptions,
  useQuery,
} from "@tanstack/react-query";
import { monthRange } from "@/lib/date";
import type { OverviewSearch } from "@/lib/search-schemas";
import { fetchOverview } from "./api";

/** Without dates in the URL, ask for this month explicitly so the label is true. */
export const overviewParams = (search: OverviewSearch) =>
  search.startDate && search.endDate ? search : monthRange();

export const overviewQueryOptions = (params?: AdminOverviewQueryInput) =>
  queryOptions({
    queryKey: ["overview", params] as const,
    queryFn: () => fetchOverview(params),
    staleTime: 30_000,
    placeholderData: keepPreviousData,
  });

export function useOverview(params?: AdminOverviewQueryInput) {
  return useQuery(overviewQueryOptions(params));
}

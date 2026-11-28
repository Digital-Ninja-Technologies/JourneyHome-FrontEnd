import { createFileRoute } from "@tanstack/react-router";
import { preload } from "@/lib/query/preload";
import { overviewSearchSchema } from "@/lib/search-schemas";
import { OverviewView } from "@/modules/overview/components/overview-view";
import {
  overviewParams,
  overviewQueryOptions,
} from "@/modules/overview/query-options";

export const Route = createFileRoute("/_protected/")({
  validateSearch: overviewSearchSchema,
  // Only the params the query uses, so other search changes don't reload.
  loaderDeps: ({ search: { startDate, endDate } }) => ({ startDate, endDate }),
  loader: ({ context, deps }) => {
    preload(context.queryClient, overviewQueryOptions(overviewParams(deps)));
  },
  component: OverviewView,
});

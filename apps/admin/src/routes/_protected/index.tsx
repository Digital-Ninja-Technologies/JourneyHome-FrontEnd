import { createFileRoute } from "@tanstack/react-router";
import { overviewSearchSchema } from "@/lib/search-schemas";
import { OverviewView } from "@/modules/overview/components/overview-view";
import {
  overviewParams,
  overviewQueryOptions,
} from "@/modules/overview/query-options";

export const Route = createFileRoute("/_protected/")({
  validateSearch: overviewSearchSchema,
  loaderDeps: ({ search }) => search,
  loader: ({ context, deps }) => {
    void context.queryClient.prefetchQuery(
      overviewQueryOptions(overviewParams(deps)),
    );
  },
  component: OverviewView,
});

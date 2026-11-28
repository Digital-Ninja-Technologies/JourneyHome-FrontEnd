import { createFileRoute } from "@tanstack/react-router";
import { plansSearchSchema } from "@/lib/search-schemas";
import { PlansView } from "@/modules/plans/components/plans-view";
import { plansQueryOptions } from "@/modules/plans/query-options";

export const Route = createFileRoute("/_protected/plans/")({
  validateSearch: plansSearchSchema,
  loaderDeps: ({ search }) => search,
  loader: ({ context, deps }) => {
    void context.queryClient.prefetchQuery(plansQueryOptions(deps));
  },
  component: PlansView,
});

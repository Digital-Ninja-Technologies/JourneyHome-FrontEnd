import { createFileRoute } from "@tanstack/react-router";
import { preload } from "@/lib/query/preload";
import { plansSearchSchema } from "@/lib/search-schemas";
import { PlansView } from "@/modules/plans/components/plans-view";
import { plansQueryOptions } from "@/modules/plans/query-options";

export const Route = createFileRoute("/_protected/plans/")({
  validateSearch: plansSearchSchema,
  // Only the params the query uses, so other search changes don't reload.
  loaderDeps: ({ search: { page, limit, search, status } }) => ({
    page,
    limit,
    search,
    status,
  }),
  loader: ({ context, deps }) => {
    preload(context.queryClient, plansQueryOptions(deps));
  },
  component: PlansView,
});

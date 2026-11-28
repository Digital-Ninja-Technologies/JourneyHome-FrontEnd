import { createFileRoute } from "@tanstack/react-router";
import { preload } from "@/lib/query/preload";
import { plansSearchSchema } from "@/lib/search-schemas";
import { PlansView } from "@/modules/plans/components/plans-view";
import { plansQueryOptions } from "@/modules/plans/query-options";
import { serviceRequestsQueryOptions } from "@/modules/service-requests/query-options";

export const Route = createFileRoute("/app/plans/")({
  validateSearch: plansSearchSchema,
  loader: ({ context: { queryClient, user } }) => {
    preload(queryClient, plansQueryOptions(undefined, user.id));
    preload(queryClient, serviceRequestsQueryOptions(undefined, user.id));
  },
  component: PlansView,
});

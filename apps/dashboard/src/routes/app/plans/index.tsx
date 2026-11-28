import { createFileRoute } from "@tanstack/react-router";
import { plansSearchSchema } from "@/lib/search-schemas";
import { PlansView } from "@/modules/plans/components/plans-view";
import { plansQueryOptions } from "@/modules/plans/query-options";
import { serviceRequestsQueryOptions } from "@/modules/service-requests/query-options";

export const Route = createFileRoute("/app/plans/")({
  validateSearch: plansSearchSchema,
  loader: ({ context: { queryClient, user } }) => {
    void queryClient.prefetchQuery(plansQueryOptions(undefined, user.id));
    void queryClient.prefetchQuery(
      serviceRequestsQueryOptions(undefined, user.id),
    );
  },
  component: PlansView,
});

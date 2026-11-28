import { createFileRoute } from "@tanstack/react-router";
import { paymentsQueryOptions } from "@/modules/payments/query-options";
import { PlanDetailView } from "@/modules/plans/components/plan-detail-view";
import { planQueryOptions } from "@/modules/plans/query-options";
import { serviceRequestsQueryOptions } from "@/modules/service-requests/query-options";

export const Route = createFileRoute("/app/plans/$id")({
  loader: ({ context: { queryClient, user }, params }) => {
    void queryClient.prefetchQuery(planQueryOptions(params.id, user.id));
    void queryClient.prefetchQuery(paymentsQueryOptions(undefined, user.id));
    void queryClient.prefetchQuery(
      serviceRequestsQueryOptions(undefined, user.id),
    );
  },
  component: PlanDetailView,
});

import { createFileRoute } from "@tanstack/react-router";
import { preload } from "@/lib/query/preload";
import { paymentsQueryOptions } from "@/modules/payments/query-options";
import { PlanDetailView } from "@/modules/plans/components/plan-detail-view";
import { planQueryOptions } from "@/modules/plans/query-options";
import { serviceRequestsQueryOptions } from "@/modules/service-requests/query-options";

export const Route = createFileRoute("/app/plans/$id")({
  loader: ({ context: { queryClient, user }, params }) => {
    preload(queryClient, planQueryOptions(params.id, user.id));
    preload(queryClient, paymentsQueryOptions(undefined, user.id));
    preload(queryClient, serviceRequestsQueryOptions(undefined, user.id));
  },
  component: PlanDetailView,
});

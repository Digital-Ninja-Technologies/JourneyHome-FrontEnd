import { createFileRoute } from "@tanstack/react-router";
import { PlanDetailView } from "@/modules/plans/components/plan-detail-view";
import { planQueryOptions } from "@/modules/plans/query-options";

export const Route = createFileRoute("/_protected/plans/$id")({
  loader: ({ context, params }) => {
    void context.queryClient.prefetchQuery(planQueryOptions(params.id));
  },
  component: PlanDetailView,
});

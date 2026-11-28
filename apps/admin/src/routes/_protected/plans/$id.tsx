import { createFileRoute } from "@tanstack/react-router";
import { preload } from "@/lib/query/preload";
import { PlanDetailView } from "@/modules/plans/components/plan-detail-view";
import { planQueryOptions } from "@/modules/plans/query-options";

export const Route = createFileRoute("/_protected/plans/$id")({
  loader: ({ context, params }) => {
    preload(context.queryClient, planQueryOptions(params.id));
  },
  component: PlanDetailView,
});

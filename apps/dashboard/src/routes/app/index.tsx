import { createFileRoute } from "@tanstack/react-router";
import { preload } from "@/lib/query/preload";
import { DashboardView } from "@/modules/dashboard/components/dashboard-view";
import { paymentsQueryOptions } from "@/modules/payments/query-options";
import {
  plansDashboardSummaryQueryOptions,
  plansQueryOptions,
} from "@/modules/plans/query-options";

export const Route = createFileRoute("/app/")({
  loader: ({ context: { queryClient, user } }) => {
    preload(queryClient, plansQueryOptions(undefined, user.id));
    preload(queryClient, paymentsQueryOptions(undefined, user.id));
    preload(queryClient, plansDashboardSummaryQueryOptions(user.id));
  },
  component: DashboardView,
});

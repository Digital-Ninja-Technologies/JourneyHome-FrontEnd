import { createFileRoute } from "@tanstack/react-router";
import { DashboardView } from "@/modules/dashboard/components/dashboard-view";
import { paymentsQueryOptions } from "@/modules/payments/query-options";
import {
  plansDashboardSummaryQueryOptions,
  plansQueryOptions,
} from "@/modules/plans/query-options";

export const Route = createFileRoute("/app/")({
  loader: ({ context: { queryClient, user } }) => {
    void queryClient.prefetchQuery(plansQueryOptions(undefined, user.id));
    void queryClient.prefetchQuery(paymentsQueryOptions(undefined, user.id));
    void queryClient.prefetchQuery(plansDashboardSummaryQueryOptions(user.id));
  },
  component: DashboardView,
});

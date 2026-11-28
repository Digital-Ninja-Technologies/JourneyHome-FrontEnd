import { createFileRoute } from "@tanstack/react-router";
import { planSearchSchema } from "@/lib/search-schemas";
import { PaymentsView } from "@/modules/payments/components/payments-view";
import { paymentsQueryOptions } from "@/modules/payments/query-options";
import { plansQueryOptions } from "@/modules/plans/query-options";

export const Route = createFileRoute("/app/payments/")({
  validateSearch: planSearchSchema,
  loader: ({ context: { queryClient, user } }) => {
    void queryClient.prefetchQuery(plansQueryOptions(undefined, user.id));
    void queryClient.prefetchQuery(paymentsQueryOptions(undefined, user.id));
  },
  component: PaymentsView,
});

import { createFileRoute } from "@tanstack/react-router";
import { planSearchSchema } from "@/lib/search-schemas";
import { MakePaymentView } from "@/modules/payments/components/make-payment-view";
import { plansQueryOptions } from "@/modules/plans/query-options";

export const Route = createFileRoute("/app/payments/new")({
  validateSearch: planSearchSchema,
  loader: ({ context: { queryClient, user } }) => {
    void queryClient.prefetchQuery(plansQueryOptions(undefined, user.id));
  },
  component: MakePaymentView,
});

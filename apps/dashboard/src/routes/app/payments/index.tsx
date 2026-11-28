import { createFileRoute } from "@tanstack/react-router";
import { preload } from "@/lib/query/preload";
import { planSearchSchema } from "@/lib/search-schemas";
import { PaymentsView } from "@/modules/payments/components/payments-view";
import { paymentsQueryOptions } from "@/modules/payments/query-options";
import { plansQueryOptions } from "@/modules/plans/query-options";

export const Route = createFileRoute("/app/payments/")({
  validateSearch: planSearchSchema,
  loader: ({ context: { queryClient, user } }) => {
    preload(queryClient, plansQueryOptions(undefined, user.id));
    preload(queryClient, paymentsQueryOptions(undefined, user.id));
  },
  component: PaymentsView,
});

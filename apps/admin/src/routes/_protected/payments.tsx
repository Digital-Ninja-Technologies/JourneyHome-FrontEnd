import { createFileRoute } from "@tanstack/react-router";
import { paymentsSearchSchema } from "@/lib/search-schemas";
import { PaymentsView } from "@/modules/payments/components/payments-view";
import { paymentsQueryOptions } from "@/modules/payments/query-options";

export const Route = createFileRoute("/_protected/payments")({
  validateSearch: paymentsSearchSchema,
  loaderDeps: ({ search }) => search,
  loader: ({ context, deps }) => {
    void context.queryClient.prefetchQuery(paymentsQueryOptions(deps));
  },
  component: PaymentsView,
});

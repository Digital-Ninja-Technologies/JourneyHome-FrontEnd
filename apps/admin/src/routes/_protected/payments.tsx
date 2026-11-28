import { createFileRoute } from "@tanstack/react-router";
import { preload } from "@/lib/query/preload";
import { paymentsSearchSchema } from "@/lib/search-schemas";
import { PaymentsView } from "@/modules/payments/components/payments-view";
import { paymentsQueryOptions } from "@/modules/payments/query-options";

export const Route = createFileRoute("/_protected/payments")({
  validateSearch: paymentsSearchSchema,
  // Only the params the query uses, so other search changes don't reload.
  loaderDeps: ({
    search: { page, limit, search, status, purpose, from, to },
  }) => ({ page, limit, search, status, purpose, from, to }),
  loader: ({ context, deps }) => {
    preload(context.queryClient, paymentsQueryOptions(deps));
  },
  component: PaymentsView,
});

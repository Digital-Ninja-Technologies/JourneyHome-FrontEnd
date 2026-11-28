import { createFileRoute } from "@tanstack/react-router";
import { preload } from "@/lib/query/preload";
import { planSearchSchema } from "@/lib/search-schemas";
import { plansQueryOptions } from "@/modules/plans/query-options";
import { RequestServiceView } from "@/modules/service-requests/components/request-service-view";

export const Route = createFileRoute("/app/service-requests/new")({
  validateSearch: planSearchSchema,
  loader: ({ context: { queryClient, user } }) => {
    preload(queryClient, plansQueryOptions(undefined, user.id));
  },
  component: RequestServiceView,
});

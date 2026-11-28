import { createFileRoute } from "@tanstack/react-router";
import { preload } from "@/lib/query/preload";
import { serviceRequestsSearchSchema } from "@/lib/search-schemas";
import { ServiceRequestsView } from "@/modules/service-requests/components/service-requests-view";
import { serviceRequestsQueryOptions } from "@/modules/service-requests/query-options";

export const Route = createFileRoute("/_protected/service-requests/")({
  validateSearch: serviceRequestsSearchSchema,
  // Only the params the query uses, so other search changes don't reload.
  loaderDeps: ({ search: { page, limit, search, status } }) => ({
    page,
    limit,
    search,
    status,
  }),
  loader: ({ context, deps }) => {
    preload(context.queryClient, serviceRequestsQueryOptions(deps));
  },
  component: ServiceRequestsView,
});

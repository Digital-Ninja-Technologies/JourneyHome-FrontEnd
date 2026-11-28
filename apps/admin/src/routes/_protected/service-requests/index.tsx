import { createFileRoute } from "@tanstack/react-router";
import { serviceRequestsSearchSchema } from "@/lib/search-schemas";
import { ServiceRequestsView } from "@/modules/service-requests/components/service-requests-view";
import { serviceRequestsQueryOptions } from "@/modules/service-requests/query-options";

export const Route = createFileRoute("/_protected/service-requests/")({
  validateSearch: serviceRequestsSearchSchema,
  loaderDeps: ({ search }) => search,
  loader: ({ context, deps }) => {
    void context.queryClient.prefetchQuery(serviceRequestsQueryOptions(deps));
  },
  component: ServiceRequestsView,
});

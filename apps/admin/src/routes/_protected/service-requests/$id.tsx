import { createFileRoute } from "@tanstack/react-router";
import { ServiceRequestDetailView } from "@/modules/service-requests/components/service-request-detail-view";
import { serviceRequestQueryOptions } from "@/modules/service-requests/query-options";

export const Route = createFileRoute("/_protected/service-requests/$id")({
  loader: ({ context, params }) => {
    void context.queryClient.prefetchQuery(
      serviceRequestQueryOptions(params.id),
    );
  },
  component: ServiceRequestDetailView,
});

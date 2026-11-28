import { createFileRoute } from "@tanstack/react-router";
import { preload } from "@/lib/query/preload";
import { ServiceRequestDetailView } from "@/modules/service-requests/components/service-request-detail-view";
import { serviceRequestQueryOptions } from "@/modules/service-requests/query-options";

export const Route = createFileRoute("/_protected/service-requests/$id")({
  loader: ({ context, params }) => {
    preload(context.queryClient, serviceRequestQueryOptions(params.id));
  },
  component: ServiceRequestDetailView,
});

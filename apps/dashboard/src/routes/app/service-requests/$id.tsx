import { createFileRoute } from "@tanstack/react-router";
import { preload } from "@/lib/query/preload";
import { plansQueryOptions } from "@/modules/plans/query-options";
import { ServiceRequestDetailView } from "@/modules/service-requests/components/service-request-detail-view";
import { serviceRequestQueryOptions } from "@/modules/service-requests/query-options";

export const Route = createFileRoute("/app/service-requests/$id")({
  loader: ({ context: { queryClient, user }, params }) => {
    preload(queryClient, serviceRequestQueryOptions(params.id, user.id));
    preload(queryClient, plansQueryOptions(undefined, user.id));
  },
  component: ServiceRequestDetailView,
});

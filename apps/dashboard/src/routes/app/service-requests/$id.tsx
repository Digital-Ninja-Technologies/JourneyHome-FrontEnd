import { createFileRoute } from "@tanstack/react-router";
import { plansQueryOptions } from "@/modules/plans/query-options";
import { ServiceRequestDetailView } from "@/modules/service-requests/components/service-request-detail-view";
import { serviceRequestQueryOptions } from "@/modules/service-requests/query-options";

export const Route = createFileRoute("/app/service-requests/$id")({
  loader: ({ context: { queryClient, user }, params }) => {
    void queryClient.prefetchQuery(
      serviceRequestQueryOptions(params.id, user.id),
    );
    void queryClient.prefetchQuery(plansQueryOptions(undefined, user.id));
  },
  component: ServiceRequestDetailView,
});

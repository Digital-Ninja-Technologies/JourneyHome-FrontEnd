import { createFileRoute } from "@tanstack/react-router";
import { plansQueryOptions } from "@/modules/plans/query-options";
import { ServiceRequestsView } from "@/modules/service-requests/components/service-requests-view";
import { serviceRequestsQueryOptions } from "@/modules/service-requests/query-options";

export const Route = createFileRoute("/app/service-requests/")({
  loader: ({ context: { queryClient, user } }) => {
    void queryClient.prefetchQuery(
      serviceRequestsQueryOptions(undefined, user.id),
    );
    void queryClient.prefetchQuery(plansQueryOptions(undefined, user.id));
  },
  component: ServiceRequestsView,
});

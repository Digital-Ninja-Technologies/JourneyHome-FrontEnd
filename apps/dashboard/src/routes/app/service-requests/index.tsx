import { createFileRoute } from "@tanstack/react-router";
import { preload } from "@/lib/query/preload";
import { plansQueryOptions } from "@/modules/plans/query-options";
import { ServiceRequestsView } from "@/modules/service-requests/components/service-requests-view";
import { serviceRequestsQueryOptions } from "@/modules/service-requests/query-options";

export const Route = createFileRoute("/app/service-requests/")({
  loader: ({ context: { queryClient, user } }) => {
    preload(queryClient, serviceRequestsQueryOptions(undefined, user.id));
    preload(queryClient, plansQueryOptions(undefined, user.id));
  },
  component: ServiceRequestsView,
});

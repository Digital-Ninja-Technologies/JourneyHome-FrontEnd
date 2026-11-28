import { createFileRoute } from "@tanstack/react-router";
import { preload } from "@/lib/query/preload";
import { plansQueryOptions } from "@/modules/plans/query-options";
import { serviceRequestsQueryOptions } from "@/modules/service-requests/query-options";
import {
  USER_PLANS_LIMIT,
  USER_REQUESTS_LIMIT,
  UserDetailView,
} from "@/modules/users/components/user-detail-view";

export const Route = createFileRoute("/_protected/users/$id")({
  loader: ({ context: { queryClient }, params: { id } }) => {
    preload(
      queryClient,
      plansQueryOptions({ ownerId: id, limit: USER_PLANS_LIMIT }),
    );
    preload(
      queryClient,
      serviceRequestsQueryOptions({ ownerId: id, limit: USER_REQUESTS_LIMIT }),
    );
  },
  component: UserDetailView,
});

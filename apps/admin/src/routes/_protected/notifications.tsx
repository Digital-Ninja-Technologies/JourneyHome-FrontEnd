import { createFileRoute } from "@tanstack/react-router";
import { preload } from "@/lib/query/preload";
import { notificationsSearchSchema } from "@/lib/search-schemas";
import { NotificationsView } from "@/modules/notifications/components/notifications-view";
import {
  adminNotificationParams,
  adminNotificationsQueryOptions,
} from "@/modules/notifications/query-options";

export const Route = createFileRoute("/_protected/notifications")({
  validateSearch: notificationsSearchSchema,
  // Only the params the query uses, so other search changes don't reload.
  loaderDeps: ({ search: { page, limit, search, status } }) => ({
    page,
    limit,
    search,
    status,
  }),
  loader: ({ context, deps }) => {
    preload(
      context.queryClient,
      adminNotificationsQueryOptions(adminNotificationParams(deps)),
    );
  },
  component: NotificationsView,
});

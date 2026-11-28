import { createFileRoute } from "@tanstack/react-router";
import { notificationsSearchSchema } from "@/lib/search-schemas";
import { NotificationsView } from "@/modules/notifications/components/notifications-view";
import {
  adminNotificationParams,
  adminNotificationsQueryOptions,
} from "@/modules/notifications/query-options";

export const Route = createFileRoute("/_protected/notifications")({
  validateSearch: notificationsSearchSchema,
  loaderDeps: ({ search }) => search,
  loader: ({ context, deps }) => {
    void context.queryClient.prefetchQuery(
      adminNotificationsQueryOptions(adminNotificationParams(deps)),
    );
  },
  component: NotificationsView,
});

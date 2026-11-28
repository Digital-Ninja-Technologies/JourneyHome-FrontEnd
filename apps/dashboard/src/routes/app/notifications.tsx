import { createFileRoute } from "@tanstack/react-router";
import { NotificationsView } from "@/modules/notifications/components/notifications-view";
import { notificationsQueryOptions } from "@/modules/notifications/query-options";

export const Route = createFileRoute("/app/notifications")({
  loader: ({ context: { queryClient, user } }) => {
    void queryClient.prefetchQuery(
      notificationsQueryOptions(undefined, user.id),
    );
  },
  component: NotificationsView,
});

import { createFileRoute } from "@tanstack/react-router";
import { preload } from "@/lib/query/preload";
import { NotificationsView } from "@/modules/notifications/components/notifications-view";
import { notificationsQueryOptions } from "@/modules/notifications/query-options";

export const Route = createFileRoute("/app/notifications")({
  loader: ({ context: { queryClient, user } }) => {
    preload(queryClient, notificationsQueryOptions(undefined, user.id));
  },
  component: NotificationsView,
});

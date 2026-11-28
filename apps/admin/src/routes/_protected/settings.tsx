import { createFileRoute } from "@tanstack/react-router";
import { adminsQueryOptions } from "@/modules/admin-team/query-options";
import { meQueryOptions } from "@/modules/auth/query-options";
import { packagesQueryOptions } from "@/modules/packages/query-options";
import { SettingsView } from "@/modules/settings/components/settings-view";

export const Route = createFileRoute("/_protected/settings")({
  loader: ({ context: { queryClient, user } }) => {
    void queryClient.prefetchQuery(packagesQueryOptions());
    void queryClient.prefetchQuery(meQueryOptions());
    if (user.isSuperAdmin) void queryClient.prefetchQuery(adminsQueryOptions());
  },
  component: SettingsView,
});

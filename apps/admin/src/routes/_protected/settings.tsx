import { createFileRoute } from "@tanstack/react-router";
import { preload } from "@/lib/query/preload";
import { adminsQueryOptions } from "@/modules/admin-team/query-options";
import { meQueryOptions } from "@/modules/auth/query-options";
import { packagesQueryOptions } from "@/modules/packages/query-options";
import { SettingsView } from "@/modules/settings/components/settings-view";

export const Route = createFileRoute("/_protected/settings")({
  loader: ({ context: { queryClient, user } }) => {
    preload(queryClient, packagesQueryOptions());
    preload(queryClient, meQueryOptions());
    if (user.isSuperAdmin) preload(queryClient, adminsQueryOptions());
  },
  component: SettingsView,
});

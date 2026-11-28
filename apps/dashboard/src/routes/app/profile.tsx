import { createFileRoute } from "@tanstack/react-router";
import { preload } from "@/lib/query/preload";
import { profileSearchSchema } from "@/lib/search-schemas";
import { ProfileView } from "@/modules/profile/components/profile-view";
import { meQueryOptions } from "@/modules/profile/query-options";

export const Route = createFileRoute("/app/profile")({
  validateSearch: profileSearchSchema,
  loader: ({ context: { queryClient, user } }) => {
    preload(queryClient, meQueryOptions(user.id));
  },
  component: ProfileView,
});

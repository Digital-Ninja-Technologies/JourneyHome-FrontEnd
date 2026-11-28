import { createFileRoute } from "@tanstack/react-router";
import { preload } from "@/lib/query/preload";
import { usersSearchSchema } from "@/lib/search-schemas";
import { UsersView } from "@/modules/users/components/users-view";
import { usersQueryOptions } from "@/modules/users/query-options";

export const Route = createFileRoute("/_protected/users/")({
  validateSearch: usersSearchSchema,
  // Only the params the query uses, so other search changes don't reload.
  loaderDeps: ({ search: { page, limit, search } }) => ({
    page,
    limit,
    search,
  }),
  loader: ({ context, deps }) => {
    preload(context.queryClient, usersQueryOptions(deps));
  },
  component: UsersView,
});

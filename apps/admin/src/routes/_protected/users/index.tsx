import { createFileRoute } from "@tanstack/react-router";
import { usersSearchSchema } from "@/lib/search-schemas";
import { UsersView } from "@/modules/users/components/users-view";
import { usersQueryOptions } from "@/modules/users/query-options";

export const Route = createFileRoute("/_protected/users/")({
  validateSearch: usersSearchSchema,
  loaderDeps: ({ search }) => search,
  loader: ({ context, deps }) => {
    void context.queryClient.prefetchQuery(usersQueryOptions(deps));
  },
  component: UsersView,
});

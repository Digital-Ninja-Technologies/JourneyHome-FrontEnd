import { createFileRoute } from "@tanstack/react-router";
import { preload } from "@/lib/query/preload";
import { contactSearchSchema } from "@/lib/search-schemas";
import { ContactView } from "@/modules/contact/components/contact-view";
import { contactMessagesQueryOptions } from "@/modules/contact/query-options";

export const Route = createFileRoute("/_protected/contact/")({
  validateSearch: contactSearchSchema,
  // Only the params the query uses, so other search changes don't reload.
  loaderDeps: ({ search: { page, limit, search } }) => ({
    page,
    limit,
    search,
  }),
  loader: ({ context, deps }) => {
    preload(context.queryClient, contactMessagesQueryOptions(deps));
  },
  component: ContactView,
});

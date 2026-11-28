import { createFileRoute } from "@tanstack/react-router";
import { contactSearchSchema } from "@/lib/search-schemas";
import { ContactView } from "@/modules/contact/components/contact-view";
import { contactMessagesQueryOptions } from "@/modules/contact/query-options";

export const Route = createFileRoute("/_protected/contact/")({
  validateSearch: contactSearchSchema,
  // `message` only opens the details sheet; it isn't a list filter.
  loaderDeps: ({ search: { message: _message, ...list } }) => list,
  loader: ({ context, deps }) => {
    void context.queryClient.prefetchQuery(contactMessagesQueryOptions(deps));
  },
  component: ContactView,
});

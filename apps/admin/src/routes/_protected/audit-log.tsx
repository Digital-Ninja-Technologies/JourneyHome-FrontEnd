import { createFileRoute } from "@tanstack/react-router";
import { auditLogSearchSchema } from "@/lib/search-schemas";
import { AuditLogView } from "@/modules/audit-log/components/audit-log-view";
import {
  auditLogParams,
  auditLogsQueryOptions,
} from "@/modules/audit-log/query-options";

export const Route = createFileRoute("/_protected/audit-log")({
  validateSearch: auditLogSearchSchema,
  loaderDeps: ({ search }) => search,
  loader: ({ context, deps }) => {
    void context.queryClient.prefetchQuery(
      auditLogsQueryOptions(auditLogParams(deps)),
    );
  },
  component: AuditLogView,
});

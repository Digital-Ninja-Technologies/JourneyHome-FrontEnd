import { createFileRoute } from "@tanstack/react-router";
import { preload } from "@/lib/query/preload";
import { auditLogSearchSchema } from "@/lib/search-schemas";
import { AuditLogView } from "@/modules/audit-log/components/audit-log-view";
import {
  auditLogParams,
  auditLogsQueryOptions,
} from "@/modules/audit-log/query-options";

export const Route = createFileRoute("/_protected/audit-log")({
  validateSearch: auditLogSearchSchema,
  // Only the params the query uses, so other search changes don't reload.
  loaderDeps: ({
    search: { page, limit, action, resourceType, from, to },
  }) => ({ page, limit, action, resourceType, from, to }),
  loader: ({ context, deps }) => {
    preload(context.queryClient, auditLogsQueryOptions(auditLogParams(deps)));
  },
  component: AuditLogView,
});

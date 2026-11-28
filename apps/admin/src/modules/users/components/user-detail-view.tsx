import { buttonVariants } from "@journeyhome/ui/components/button";
import { cn } from "@journeyhome/ui/lib/utils";
import { useSuspenseQuery } from "@tanstack/react-query";
import { Link, useParams } from "@tanstack/react-router";
import { AsyncBoundary } from "@/components/async-boundary";
import { PageHeader } from "@/components/page-header";
import { SectionCard } from "@/components/section-card";
import { DetailHeaderSkeleton, ListRowsSkeleton } from "@/components/skeletons";
import {
  PaymentStatusPill,
  PlanStatusPill,
  RequestStatusPill,
  UserStatusPill,
} from "@/components/status-pill";
import {
  capitalise,
  formatDate,
  formatMoney,
  formatMonthYear,
} from "@/lib/format";
import { paymentsQueryOptions } from "@/modules/payments/query-options";
import { plansQueryOptions } from "@/modules/plans/query-options";
import { serviceRequestsQueryOptions } from "@/modules/service-requests/query-options";
import { useUserSummary } from "../query-options";

const rowClass =
  "flex items-center justify-between gap-4 border-t border-border py-4 first:border-0 first:pt-0 hover:opacity-80";

export const USER_PLANS_LIMIT = 50;
export const USER_REQUESTS_LIMIT = 50;

export function UserDetailView() {
  const { id } = useParams({ from: "/_protected/users/$id" });
  const { user, isPending, isError } = useUserSummary(id);
  const name = user?.name ?? "Customer";

  return (
    <main className="flex max-w-[960px] flex-col gap-6">
      {isPending && !user ? (
        <DetailHeaderSkeleton crumb="Users" description />
      ) : (
        <PageHeader
          crumbs={[{ label: "Users", to: "/users" }, { label: name }]}
          title={name}
          badge={user?.status && <UserStatusPill status={user.status} />}
          description={
            user
              ? `${user.email}${user.createdAt ? ` · Joined ${formatDate(user.createdAt)}` : ""}`
              : isError
                ? "This customer's details couldn't be loaded."
                : "This customer has no plans yet, so their profile details aren't available."
          }
        />
      )}

      <AsyncBoundary
        errorTitle="Couldn't load this customer's plans"
        loadingFallback={<SectionSkeleton title="Plans" />}
      >
        <UserPlans ownerId={id} />
      </AsyncBoundary>

      <AsyncBoundary
        errorTitle="Couldn't load this customer's requests"
        loadingFallback={<SectionSkeleton title="Service requests" />}
      >
        <UserRequests ownerId={id} />
      </AsyncBoundary>

      {user ? (
        <AsyncBoundary
          errorTitle="Couldn't load recent payments"
          loadingFallback={<SectionSkeleton title="Recent payments" />}
        >
          <UserPayments email={user.email} />
        </AsyncBoundary>
      ) : (
        isPending && <SectionSkeleton title="Recent payments" />
      )}
    </main>
  );
}

function SectionSkeleton({ title }: { title: string }) {
  return (
    <SectionCard title={title}>
      <ListRowsSkeleton rows={2} />
    </SectionCard>
  );
}

function UserPlans({ ownerId }: { ownerId: string }) {
  const { data } = useSuspenseQuery(
    plansQueryOptions({ ownerId, limit: USER_PLANS_LIMIT }),
  );
  return (
    <SectionCard title={`Plans (${data.pagination.total})`}>
      {data.items.length === 0 ? (
        <p className="text-sm text-muted-foreground">No plans yet.</p>
      ) : (
        data.items.map((p) => (
          <Link
            key={p._id}
            to="/plans/$id"
            params={{ id: p._id }}
            className={rowClass}
          >
            <div className="min-w-0">
              <div className="text-[15px] font-bold">
                {p.coveredPerson.fullName}{" "}
                <span className="font-normal text-muted-foreground">
                  · {capitalise(p.coveredPerson.relationship)} ·{" "}
                  {p.packageDetails.name}
                </span>
              </div>
              <div className="text-xs text-muted-foreground">
                {formatMoney(p.totalContributedAmount, p.currency)} saved ·
                started {formatMonthYear(p.startDate)}
              </div>
            </div>
            <PlanStatusPill status={p.status} />
          </Link>
        ))
      )}
    </SectionCard>
  );
}

function UserRequests({ ownerId }: { ownerId: string }) {
  const { data } = useSuspenseQuery(
    serviceRequestsQueryOptions({ ownerId, limit: USER_REQUESTS_LIMIT }),
  );
  return (
    <SectionCard title={`Service requests (${data.pagination.total})`}>
      {data.items.length === 0 ? (
        <p className="text-sm text-muted-foreground">No service requests.</p>
      ) : (
        data.items.map((r) => (
          <Link
            key={r._id}
            to="/service-requests/$id"
            params={{ id: r._id }}
            className={rowClass}
          >
            <div className="min-w-0">
              <div className="text-[15px] font-bold">
                {r.coveredPersonSnapshot.fullName}&rsquo;s service
              </div>
              <div className="text-xs text-muted-foreground">
                Requested {formatDate(r.createdAt)} · {r.serviceLocation}
              </div>
            </div>
            <RequestStatusPill status={r.status} />
          </Link>
        ))
      )}
    </SectionCard>
  );
}

/** Payments can't be filtered by owner id; the search matches the customer's email. */
function UserPayments({ email }: { email: string }) {
  const { data } = useSuspenseQuery(
    paymentsQueryOptions({ search: email, limit: 10 }),
  );
  return (
    <SectionCard
      title="Recent payments"
      action={
        <Link
          to="/payments"
          search={{ search: email }}
          className={cn(
            buttonVariants({ variant: "link", size: "sm" }),
            "h-auto p-0",
          )}
        >
          All payments
        </Link>
      }
    >
      {data.items.length === 0 ? (
        <p className="text-sm text-muted-foreground">No payments yet.</p>
      ) : (
        data.items.map((p) => (
          <div key={p._id} className={rowClass}>
            <div className="min-w-0">
              <div className="font-mono text-xs font-semibold">
                {p.reference}
              </div>
              <div className="text-xs text-muted-foreground">
                {formatDate(p.createdAt)}
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-bold tabular-nums">
                {formatMoney(p.amount, p.currency)}
              </span>
              <PaymentStatusPill status={p.status} />
            </div>
          </div>
        ))
      )}
    </SectionCard>
  );
}

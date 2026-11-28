import { Skeleton } from "@journeyhome/ui/components/skeleton";
import { cn } from "@journeyhome/ui/lib/utils";

/* -------------------------------------------------------------------------- */
/*                               Basic Skeletons                              */
/* -------------------------------------------------------------------------- */

export function CardSkeleton({
  className,
  lines = 3,
}: {
  className?: string;
  lines?: number;
}) {
  return (
    <div
      role="status"
      aria-label="Loading card..."
      className={cn(
        "flex flex-col gap-3 rounded-3xl border border-border bg-white p-6 shadow-sm",
        className,
      )}
    >
      <div className="flex items-center justify-between">
        <Skeleton className="h-6 w-1/3 rounded-lg" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
      <div className="flex flex-col gap-2 pt-2">
        {Array.from({ length: lines }).map((_, i) => (
          <Skeleton
            key={i}
            className={cn(
              "h-4 rounded-md",
              i === lines - 1 ? "w-2/3" : "w-full",
            )}
          />
        ))}
      </div>
    </div>
  );
}

export function TableSkeleton({
  rows = 4,
  columns = 4,
  className,
}: {
  rows?: number;
  columns?: number;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-label="Loading table..."
      className={cn(
        "flex flex-col gap-3 overflow-hidden rounded-3xl bg-white p-6",
        className,
      )}
    >
      <div className="flex items-center justify-between border-b border-border/80 pb-3">
        {Array.from({ length: columns }).map((_, c) => (
          <Skeleton key={c} className="h-4 w-20 rounded-md" />
        ))}
      </div>
      <div className="flex flex-col gap-3.5 pt-1">
        {Array.from({ length: rows }).map((_, r) => (
          <div key={r} className="flex items-center justify-between gap-4">
            {Array.from({ length: columns }).map((_, c) => (
              <Skeleton
                key={c}
                className={cn("h-4 rounded-md", c === 0 ? "w-32" : "w-20")}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Plans Skeletons                              */
/* -------------------------------------------------------------------------- */

/**
 * The dashboard's "Your plans" grid: one `PlanCard` and the dashed card for
 * starting another plan.
 */
export function PlansCardsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading plans..."
      className="grid gap-4 sm:grid-cols-2"
    >
      <div className="flex flex-col gap-4 rounded-3xl border border-border bg-white p-5">
        <div className="flex flex-col gap-2 py-0.5">
          <Skeleton className="h-6 w-44 rounded-lg" />
          <Skeleton className="h-3.5 w-28 rounded" />
        </div>
        <div className="flex items-center justify-between">
          <Skeleton className="h-6 w-20 rounded-full" />
          <Skeleton className="h-3 w-16 rounded" />
        </div>
        <Skeleton className="my-1 h-8 w-32 rounded-lg" />
        <div className="flex justify-between">
          <Skeleton className="h-3 w-20 rounded" />
          <Skeleton className="h-3 w-16 rounded" />
        </div>
        <Skeleton className="h-10 w-full rounded-full" />
      </div>
      <div className="flex min-h-[270px] flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-foreground/30 p-6">
        <Skeleton className="size-[52px] rounded-full" />
        <Skeleton className="h-6 w-40 rounded-lg" />
        <Skeleton className="h-3 w-48 rounded" />
        <Skeleton className="h-3 w-36 rounded" />
      </div>
    </div>
  );
}

/** One full-width plan section on the My plans page. */
export function PlanSectionsSkeleton({ count = 1 }: { count?: number }) {
  return (
    <div role="status" aria-label="Loading plans..." className="contents">
      {Array.from({ length: count }, (_, i) => `plan-${i}`).map((key) => (
        <section
          key={key}
          className="flex flex-col gap-6 rounded-[32px] border border-border bg-white p-8"
        >
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-3">
                <Skeleton className="h-9 w-56 rounded-lg" />
                <Skeleton className="h-6 w-20 rounded-full" />
              </div>
              <Skeleton className="h-4 w-72 max-w-full rounded" />
            </div>
            <Skeleton className="h-10 w-28 rounded-full" />
          </div>
          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {["a", "b", "c", "d"].map((k) => (
              <div key={k} className="flex flex-col gap-2">
                <Skeleton className="h-3 w-28 rounded" />
                <Skeleton className="h-8 w-28 rounded-lg" />
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

/** Plan detail: header, the dark figures band, "Who this plan is for", history. */
export function PlanDetailSkeleton() {
  return (
    <main
      role="status"
      aria-label="Loading plan..."
      className="flex max-w-4xl flex-1 flex-col gap-6"
    >
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-1 text-sm text-muted-foreground">
          Dashboard / My plans / <Skeleton className="h-3.5 w-28 rounded" />
        </div>
        <div className="flex items-center gap-3">
          <Skeleton className="my-1.5 h-12 w-80 max-w-full rounded-xl" />
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
      </div>
      <section className="flex flex-col gap-5 rounded-[28px] bg-foreground p-8">
        <div className="grid gap-6 sm:grid-cols-4">
          {["a", "b", "c", "d"].map((k) => (
            <div key={k} className="flex flex-col gap-2">
              <Skeleton className="h-3 w-28 rounded bg-canvas/15" />
              <Skeleton className="h-8 w-28 rounded-lg bg-canvas/15" />
            </div>
          ))}
        </div>
        <Skeleton className="h-3 w-96 max-w-full rounded bg-canvas/10" />
      </section>
      <section className="flex flex-col gap-6 rounded-[28px] bg-white p-8">
        <h2 className="font-serif text-[28px] font-normal">
          Who this plan is for
        </h2>
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            "Full name",
            "Relationship",
            "Date of birth",
            "Gender",
            "Phone number",
            "Started",
            "Home address",
          ].map((label) => (
            <div key={label}>
              <div className="text-xs font-semibold uppercase tracking-[2px] text-muted-foreground">
                {label}
              </div>
              <Skeleton className="mt-2 h-4 w-32 rounded" />
            </div>
          ))}
        </div>
      </section>
      <section className="flex flex-col gap-1 rounded-[28px] bg-white p-8">
        <h2 className="mb-2 font-serif text-[28px] font-normal">
          Payment history
        </h2>
        <RecentPaymentsSkeleton rows={2} />
      </section>
    </main>
  );
}

/** The row of figure cards at the top of the dashboard and payments pages. */
export function SummaryCardsSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div
      role="status"
      aria-label="Loading summary..."
      className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton
          key={i}
          className="flex flex-col gap-2 rounded-[20px] bg-white p-6 shadow-sm"
        >
          <Skeleton className="h-3.5 w-28 rounded" />
          <Skeleton className="h-9 w-36 rounded-lg" />
          <Skeleton className="h-3.5 w-24 rounded" />
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Payments Skeletons                            */
/* -------------------------------------------------------------------------- */

/** Payment rows: description and date on the left, amount and status on the right. */
export function RecentPaymentsSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div
      role="status"
      aria-label="Loading payments..."
      className="flex flex-col"
    >
      {Array.from({ length: rows }, (_, i) => `pay-${i}`).map((key) => (
        <div
          key={key}
          className="flex items-center justify-between border-b border-border py-3.5 last:border-0"
        >
          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-3.5 w-40 rounded" />
            <Skeleton className="h-3 w-32 rounded" />
          </div>
          <div className="flex flex-col items-end gap-1.5">
            <Skeleton className="h-3.5 w-16 rounded" />
            <Skeleton className="h-3 w-14 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function PaymentRowsSkeleton({ count = 4 }: { count?: number }) {
  return (
    <div
      role="status"
      aria-label="Loading payments..."
      className="flex flex-col gap-3 divide-y divide-border/60"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex items-center justify-between pt-3">
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 rounded-full" />
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-4 w-36 rounded-md" />
              <Skeleton className="h-3.5 w-24 rounded" />
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex flex-col items-end gap-1">
              <Skeleton className="h-4 w-20 rounded-md" />
              <Skeleton className="h-3 w-16 rounded" />
            </div>
            <Skeleton className="h-6 w-20 rounded-full" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function PaymentsViewSkeleton() {
  return (
    <main
      role="status"
      aria-label="Loading payments..."
      className="flex flex-1 flex-col gap-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-col gap-1.5">
          <Skeleton className="h-10 w-44 rounded-xl" />
          <Skeleton className="h-4 w-64 rounded-md" />
        </div>
        <Skeleton className="h-12 w-40 rounded-2xl" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col gap-2 rounded-3xl bg-white p-5 shadow-sm"
          >
            <Skeleton className="h-3.5 w-24 rounded" />
            <Skeleton className="h-7 w-32 rounded-lg" />
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <Skeleton className="h-6 w-32 rounded-lg" />
          <div className="flex gap-2">
            <Skeleton className="h-8 w-16 rounded-xl" />
            <Skeleton className="h-8 w-16 rounded-xl" />
          </div>
        </div>
        <PaymentRowsSkeleton count={5} />
      </div>
    </main>
  );
}

/** The checkout card under "Make a payment" (the page header renders as-is). */
export function MakePaymentCardSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading your plans..."
      className="flex flex-col gap-3 rounded-[24px] border border-border bg-white p-6"
    >
      <Skeleton className="h-6 w-40 rounded-lg" />
      <Skeleton className="h-3.5 w-full rounded" />
      <Skeleton className="h-3.5 w-2/3 rounded" />
    </div>
  );
}

export function MakePaymentSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading payment form..."
      className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-4 sm:p-6"
    >
      <div className="flex flex-col gap-2">
        <Skeleton className="h-9 w-48 rounded-xl" />
        <Skeleton className="h-4 w-72 rounded-md" />
      </div>
      <div className="flex flex-col gap-4 rounded-3xl bg-white p-6 shadow-sm">
        <Skeleton className="h-5 w-32 rounded-md" />
        <div className="grid gap-3 sm:grid-cols-2">
          <Skeleton className="h-20 rounded-2xl" />
          <Skeleton className="h-20 rounded-2xl" />
        </div>
        <div className="flex flex-col gap-2 pt-2">
          <Skeleton className="h-4 w-28 rounded-md" />
          <Skeleton className="h-12 w-full rounded-xl" />
        </div>
        <Skeleton className="mt-2 h-12 w-full rounded-xl" />
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                          Service Requests Skeletons                        */
/* -------------------------------------------------------------------------- */

export function ServiceRequestsListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div
      role="status"
      aria-label="Loading service requests..."
      className="flex flex-col gap-4"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex flex-col gap-3 rounded-3xl border border-border bg-white p-6 shadow-sm"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1.5">
              <Skeleton className="h-6 w-44 rounded-lg" />
              <Skeleton className="h-4 w-32 rounded-md" />
            </div>
            <Skeleton className="h-6 w-24 rounded-full" />
          </div>
          <Skeleton className="h-4 w-3/4 rounded-md" />
          <div className="flex items-center justify-between border-t border-border/60 pt-3">
            <Skeleton className="h-3.5 w-28 rounded" />
            <Skeleton className="h-8 w-24 rounded-xl" />
          </div>
        </div>
      ))}
    </div>
  );
}

export function RequestServiceSkeleton() {
  return (
    <main
      role="status"
      aria-label="Loading service request form..."
      className="flex flex-1 flex-col gap-6 max-w-3xl"
    >
      <div className="flex flex-col gap-2">
        <Skeleton className="h-10 w-56 rounded-xl" />
        <Skeleton className="h-4 w-80 rounded-md" />
      </div>
      <div className="flex flex-col gap-5 rounded-3xl bg-white p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-28 rounded-md" />
          <Skeleton className="h-12 w-full rounded-xl" />
        </div>
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-36 rounded-md" />
          <div className="grid gap-3 sm:grid-cols-2">
            <Skeleton className="h-24 rounded-2xl" />
            <Skeleton className="h-24 rounded-2xl" />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <Skeleton className="h-4 w-40 rounded-md" />
          <Skeleton className="h-32 w-full rounded-2xl" />
        </div>
        <Skeleton className="h-12 w-full rounded-xl" />
      </div>
    </main>
  );
}

export function ServiceRequestDetailSkeleton() {
  return (
    <main
      role="status"
      aria-label="Loading service request..."
      className="flex max-w-4xl flex-1 flex-col gap-6"
    >
      <div className="flex flex-col gap-2">
        <Skeleton className="h-4 w-48 rounded-md" />
        <Skeleton className="h-12 w-80 max-w-full rounded-xl" />
      </div>
      <div className="flex flex-col gap-5 rounded-[28px] bg-foreground p-8">
        <Skeleton className="h-1 w-full rounded-full bg-canvas/20" />
        <Skeleton className="h-4 w-full rounded-md bg-canvas/15" />
        <Skeleton className="h-4 w-2/3 rounded-md bg-canvas/15" />
      </div>
      <div className="flex flex-col gap-4 rounded-[28px] bg-white p-8">
        <Skeleton className="h-7 w-40 rounded-lg" />
        <Skeleton className="h-20 w-full rounded-2xl" />
        <Skeleton className="h-20 w-full rounded-2xl" />
      </div>
      <div className="grid gap-6 rounded-[28px] bg-white p-8 sm:grid-cols-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="flex flex-col gap-1.5">
            <Skeleton className="h-3.5 w-20 rounded" />
            <Skeleton className="h-5 w-32 rounded-md" />
          </div>
        ))}
      </div>
    </main>
  );
}

export function ServiceDocumentsSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading documents..."
      className="flex flex-col gap-4"
    >
      {Array.from({ length: 3 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center justify-between rounded-2xl border border-border bg-white p-4"
        >
          <div className="flex items-center gap-3">
            <Skeleton className="size-8 rounded-lg" />
            <div className="flex flex-col gap-1">
              <Skeleton className="h-4 w-36 rounded-md" />
              <Skeleton className="h-3 w-20 rounded" />
            </div>
          </div>
          <Skeleton className="h-8 w-24 rounded-xl" />
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                         Notifications & Profile Skeletons                  */
/* -------------------------------------------------------------------------- */

/** One white card of notification rows: unread dot, icon tile, title, message, time. */
export function NotificationsListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <ul
      role="status"
      aria-label="Loading notifications..."
      className="rounded-3xl bg-white px-7 py-2"
    >
      {Array.from({ length: count }, (_, i) => `note-${i}`).map((key) => (
        <li
          key={key}
          className="flex items-start gap-4 border-b border-border py-5 last:border-0"
        >
          <span className="mt-5 size-2 shrink-0" />
          <Skeleton className="size-10 shrink-0 rounded-xl" />
          <div className="flex flex-1 flex-col gap-2 pt-0.5">
            <Skeleton className="h-4 w-44 rounded" />
            <Skeleton className="h-3.5 w-64 max-w-full rounded" />
            <Skeleton className="h-3 w-24 rounded" />
          </div>
        </li>
      ))}
    </ul>
  );
}

export function ProfileSkeleton() {
  return (
    <main
      role="status"
      aria-label="Loading profile..."
      className="flex flex-1 flex-col gap-6 max-w-4xl"
    >
      <div className="flex flex-col gap-1.5">
        <Skeleton className="h-10 w-48 rounded-xl" />
        <Skeleton className="h-4 w-64 rounded-md" />
      </div>

      <div className="flex flex-col gap-6 rounded-3xl bg-white p-6 sm:p-8 shadow-sm">
        <div className="flex items-center gap-4">
          <Skeleton className="size-16 rounded-full" />
          <div className="flex flex-col gap-2">
            <Skeleton className="h-6 w-40 rounded-lg" />
            <Skeleton className="h-4 w-28 rounded-md" />
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 pt-2">
          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-4 w-20 rounded" />
            <Skeleton className="h-12 w-full rounded-xl" />
          </div>
          <div className="flex flex-col gap-1.5">
            <Skeleton className="h-4 w-20 rounded" />
            <Skeleton className="h-12 w-full rounded-xl" />
          </div>
        </div>
        <Skeleton className="h-11 w-32 rounded-xl" />
      </div>

      <div className="flex flex-col gap-4 rounded-3xl bg-white p-6 sm:p-8 shadow-sm">
        <Skeleton className="h-6 w-36 rounded-lg" />
        <div className="flex flex-col gap-3">
          <Skeleton className="h-12 w-full rounded-xl" />
          <Skeleton className="h-12 w-full rounded-xl" />
        </div>
        <Skeleton className="h-11 w-40 rounded-xl" />
      </div>
    </main>
  );
}

export function PackageChoiceSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div
      role="status"
      aria-label="Loading packages..."
      className="grid gap-2.5 sm:grid-cols-3 sm:gap-3"
    >
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-white p-3.5 sm:flex-col sm:items-stretch sm:gap-2 sm:p-4"
        >
          <Skeleton className="h-5 w-24 rounded-md" />
          <Skeleton className="h-6 w-20 rounded-md" />
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                       Full View & App Layout Skeletons                     */
/* -------------------------------------------------------------------------- */

export function DashboardSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading dashboard..."
      className="flex flex-col gap-8"
    >
      {/* Welcome header */}
      <div className="flex flex-col gap-2">
        <Skeleton className="h-10 w-64 rounded-xl sm:h-12" />
        <Skeleton className="h-4 w-80 rounded-md" />
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="flex flex-col gap-2 rounded-3xl bg-white p-5 shadow-sm"
          >
            <Skeleton className="h-3.5 w-28 rounded" />
            <Skeleton className="h-8 w-36 rounded-lg" />
          </div>
        ))}
      </div>

      {/* Plans Section */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-36 rounded-lg" />
          <Skeleton className="h-4 w-24 rounded-md" />
        </div>
        <PlansCardsSkeleton />
      </div>

      {/* Recent Payments Section */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <Skeleton className="h-8 w-40 rounded-lg" />
          <Skeleton className="h-4 w-16 rounded-md" />
        </div>
        <div className="flex flex-col gap-3 rounded-3xl bg-white p-6 shadow-sm">
          <RecentPaymentsSkeleton />
        </div>
      </div>
    </div>
  );
}

export function AppLayoutSkeleton() {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Desktop Sidebar placeholder */}
      <aside
        role="status"
        aria-label="Loading navigation..."
        className="sticky top-0 hidden h-screen w-[248px] shrink-0 flex-col gap-6 bg-foreground p-5 text-canvas md:flex"
      >
        <div className="flex items-center gap-3">
          <Skeleton className="size-8 rounded-lg bg-canvas/15" />
          <Skeleton className="h-5 w-28 rounded-md bg-canvas/15" />
        </div>
        <div className="flex flex-1 flex-col gap-2 pt-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="flex items-center gap-3 rounded-xl px-3 py-2.5"
            >
              <Skeleton className="size-5 rounded-md bg-canvas/10 shrink-0" />
              <Skeleton className="h-4 w-28 rounded-md bg-canvas/10" />
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3 border-t border-canvas/10 pt-4">
          <Skeleton className="size-8 rounded-full bg-canvas/15 shrink-0" />
          <div className="flex flex-1 flex-col gap-1.5">
            <Skeleton className="h-3.5 w-20 rounded bg-canvas/15" />
            <Skeleton className="h-2.5 w-28 rounded bg-canvas/10" />
          </div>
        </div>
      </aside>

      {/* Main content placeholder */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Mobile Header placeholder */}
        <header className="flex h-16 items-center justify-between border-b border-border bg-white px-4 md:hidden">
          <div className="flex items-center gap-3">
            <Skeleton className="size-8 rounded-lg" />
            <Skeleton className="h-5 w-24 rounded-md" />
          </div>
          <Skeleton className="size-9 rounded-xl" />
        </header>

        <div className="page-wrapper flex flex-1 flex-col min-w-0">
          <DashboardSkeleton />
        </div>
      </div>
    </div>
  );
}

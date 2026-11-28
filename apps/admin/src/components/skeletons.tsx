import { Skeleton } from "@journeyhome/ui/components/skeleton";
import { cn } from "@journeyhome/ui/lib/utils";
import { DetailGrid, DetailItem } from "@/components/detail-item";
import { SectionCard } from "@/components/section-card";

/* -------------------------------------------------------------------------- */
/*                                   Basics                                   */
/* -------------------------------------------------------------------------- */

/**
 * Placeholder for a row of `KpiCard`s. Pass the same grid classes as the real
 * row, and `tones` for cards that are tinted (e.g. `[, "due"]`).
 */
export function KpiRowSkeleton({
  count = 4,
  className = "grid gap-4 sm:grid-cols-2 xl:grid-cols-4",
  tones = [],
}: {
  count?: number;
  className?: string;
  tones?: readonly ("due" | undefined)[];
}) {
  return (
    <div role="status" aria-label="Loading figures…" className={className}>
      {Array.from({ length: count }, (_, i) => `kpi-${i}`).map((key, i) => (
        <div
          key={key}
          className={cn(
            "flex flex-col gap-1.5 rounded-[20px] p-5 sm:p-6",
            tones[i] === "due" ? "bg-cream" : "bg-white shadow-sm",
          )}
        >
          <Skeleton className="my-[3px] h-2.5 w-24 rounded" />
          <Skeleton className="my-[5px] h-7 w-28 rounded-lg" />
          <Skeleton className="my-1 h-3 w-32 rounded" />
        </div>
      ))}
    </div>
  );
}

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
      aria-label="Loading…"
      className={cn(
        "flex flex-col gap-3 rounded-3xl bg-white p-6 shadow-sm",
        className,
      )}
    >
      <Skeleton className="h-6 w-1/3 rounded-lg" />
      <div className="flex flex-col gap-2 pt-2">
        {Array.from({ length: lines }).map((_, i) => (
          <Skeleton
            // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton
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

/** Placeholder rows for a list inside a section card. */
export function ListRowsSkeleton({ rows = 3 }: { rows?: number }) {
  return (
    <div
      role="status"
      aria-label="Loading…"
      className="flex flex-col divide-y divide-border"
    >
      {Array.from({ length: rows }).map((_, i) => (
        <div
          // biome-ignore lint/suspicious/noArrayIndexKey: static skeleton
          key={i}
          className="flex items-center justify-between gap-4 py-3.5 first:pt-0"
        >
          <div className="flex flex-1 flex-col gap-1.5">
            <Skeleton className="h-4 w-2/5 rounded-md" />
            <Skeleton className="h-3 w-1/3 rounded" />
          </div>
          <Skeleton className="h-6 w-20 rounded-full" />
        </div>
      ))}
    </div>
  );
}

/** A single value that hasn't loaded yet, e.g. a detail item. */
export function TextSkeleton({ className }: { className?: string }) {
  return (
    <Skeleton
      role="status"
      aria-label="Loading…"
      className={cn("h-5 w-32 rounded-md", className)}
    />
  );
}

/* -------------------------------------------------------------------------- */
/*                                 Full views                                 */
/* -------------------------------------------------------------------------- */

/** Rows of a `Breakdown` card: label on the left, figure on the right. */
function BreakdownSkeleton({ title, rows }: { title: string; rows: number }) {
  return (
    <SectionCard
      title={title}
      className="gap-3"
      contentClassName="flex flex-col"
    >
      {Array.from({ length: rows }, (_, i) => `${title}-${i}`).map((key) => (
        <div
          key={key}
          className="flex items-center justify-between border-t border-border py-3"
        >
          <Skeleton className="my-[3px] h-3.5 w-32 rounded" />
          <Skeleton className="my-[3px] h-3.5 w-16 rounded" />
        </div>
      ))}
    </SectionCard>
  );
}

/** The overview below its header, which stays on screen while figures load. */
export function OverviewContentSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading overview…"
      className="flex flex-col gap-8"
    >
      <KpiRowSkeleton count={4} tones={[undefined, undefined, "due"]} />
      <div className="grid items-start gap-6 xl:grid-cols-[1.6fr_1fr]">
        <SectionCard
          title="Needs your review"
          action={<span className="text-sm text-link">See all</span>}
        >
          <div className="flex flex-col">
            {["r1", "r2", "r3"].map((key) => (
              <div
                key={key}
                className="flex items-center justify-between gap-4 border-t border-border py-4 first:border-0"
              >
                <div className="flex flex-col gap-1.5">
                  <Skeleton className="h-4 w-44 rounded" />
                  <Skeleton className="h-3 w-64 max-w-full rounded" />
                </div>
                <Skeleton className="h-5 w-24 rounded-full" />
              </div>
            ))}
          </div>
        </SectionCard>
        <BreakdownSkeleton title="Contributions" rows={4} />
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <BreakdownSkeleton title="Users" rows={3} />
        <BreakdownSkeleton title="Plans" rows={4} />
        <BreakdownSkeleton title="Service requests" rows={5} />
      </div>
    </div>
  );
}

/** A detail `PageHeader` still loading: breadcrumb, title, then a badge or a description. */
export function DetailHeaderSkeleton({
  crumb,
  description = false,
}: {
  crumb: string;
  description?: boolean;
}) {
  return (
    <div className="flex flex-col">
      <div className="mb-1 flex items-center gap-1 text-sm text-muted-foreground">
        {crumb} <span aria-hidden>/</span>
        <Skeleton className="h-3.5 w-28 rounded" />
      </div>
      <div className="flex items-center gap-3">
        <Skeleton className="my-2 h-12 w-96 max-w-full rounded-xl" />
        {!description && <Skeleton className="h-5 w-20 rounded-full" />}
      </div>
      {description && <Skeleton className="mt-2 h-4 w-52 rounded" />}
    </div>
  );
}

/** A `DetailGrid` of label/value pairs; labels are real when given. */
function DetailGridSkeleton({ labels }: { labels: readonly string[] }) {
  return (
    <DetailGrid>
      {labels.map((label) => (
        <DetailItem key={label} label={label}>
          <Skeleton className="my-[3px] h-4 w-28 rounded" />
        </DetailItem>
      ))}
    </DetailGrid>
  );
}

/** The dark status panel at the top of a detail page's side column. */
function StatusCardSkeleton({ form = false }: { form?: boolean }) {
  return (
    <SectionCard
      tone="dark"
      title="Status"
      description={<Skeleton className="h-3.5 w-48 rounded bg-canvas/15" />}
    >
      {form && (
        <div className="flex flex-col gap-3">
          <Skeleton className="h-3 w-16 rounded bg-canvas/15" />
          <Skeleton className="h-12 w-full rounded-xl bg-canvas/10" />
          <Skeleton className="h-12 w-full rounded-xl bg-canvas/15" />
        </div>
      )}
    </SectionCard>
  );
}

export function PlanDetailSkeleton() {
  return (
    <main
      role="status"
      aria-label="Loading plan…"
      className="flex flex-col gap-6"
    >
      <DetailHeaderSkeleton crumb="Plans" />
      <div className="grid items-start gap-6 xl:grid-cols-[1.7fr_1fr]">
        <div className="flex flex-col gap-6">
          <SectionCard title="Plan details">
            <DetailGridSkeleton
              labels={[
                "Plan owner",
                "Package",
                "Plan started",
                "Balance",
                "Monthly contribution",
                "Next payment",
              ]}
            />
          </SectionCard>
          <SectionCard title="Covered person">
            <DetailGridSkeleton
              labels={[
                "Full name",
                "Date of birth",
                "Gender",
                "Relationship to owner",
                "Phone",
                "Home address",
              ]}
            />
          </SectionCard>
        </div>
        <div className="flex flex-col gap-6">
          <StatusCardSkeleton form />
          <SectionCard title="Service requests">
            <ListRowsSkeleton rows={1} />
          </SectionCard>
        </div>
      </div>
    </main>
  );
}

export function RequestDetailSkeleton() {
  return (
    <main
      role="status"
      aria-label="Loading request…"
      className="flex flex-col gap-6"
    >
      <DetailHeaderSkeleton crumb="Service requests" />
      <div className="grid items-start gap-6 xl:grid-cols-[1.7fr_1fr]">
        <div className="flex flex-col gap-6">
          <SectionCard title="Request details">
            <DetailGridSkeleton
              labels={[
                "Plan owner",
                "Plan",
                "Plan balance",
                "Date of death",
                "Expected service date",
                "Venue",
                "Contact on the day",
              ]}
            />
          </SectionCard>
          <SectionCard title="Submitted documents">
            <div className="flex flex-col gap-3">
              {["d1", "d2", "d3"].map((key) => (
                <div
                  key={key}
                  className="flex items-center gap-4 rounded-2xl border border-border p-4"
                >
                  <Skeleton className="size-10 shrink-0 rounded-xl" />
                  <div className="flex flex-1 flex-col gap-1.5">
                    <Skeleton className="h-4 w-40 rounded" />
                    <Skeleton className="h-3 w-28 rounded" />
                  </div>
                  <Skeleton className="h-5 w-24 rounded-full" />
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
        <div className="flex flex-col gap-6">
          <StatusCardSkeleton />
          <SectionCard title="Timeline">
            <div className="flex items-start gap-3">
              <Skeleton className="mt-1 size-2.5 shrink-0 rounded-full" />
              <div className="flex flex-col gap-1.5">
                <Skeleton className="h-4 w-24 rounded" />
                <Skeleton className="h-3 w-32 rounded" />
              </div>
            </div>
          </SectionCard>
        </div>
      </div>
    </main>
  );
}

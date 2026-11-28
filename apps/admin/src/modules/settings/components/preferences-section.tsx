import { Skeleton } from "@journeyhome/ui/components/skeleton";
import { Switch } from "@journeyhome/ui/components/switch";
import { AsyncBoundary } from "@/components/async-boundary";
import { DemoNotice } from "@/components/demo-notice";
import { SectionCard } from "@/components/section-card";
import { useSuspenseMe } from "@/modules/auth/query-options";
import { useUpdatePreferencesMutation } from "../mutations";
import { explainError, PREFERENCES } from "../settings.utils";

export function PreferencesSection() {
  return (
    <SectionCard
      title="Notification preferences"
      description="Which operational emails you receive."
    >
      <div className="flex flex-col gap-3">
        <DemoNotice>changes are saved in this browser only.</DemoNotice>
        <AsyncBoundary
          loadingFallback={<PreferenceListSkeleton />}
          errorFallback={({ error }) => (
            <p className="text-sm text-muted-foreground">
              {explainError(error)}
            </p>
          )}
        >
          <PreferenceList />
        </AsyncBoundary>
      </div>
    </SectionCard>
  );
}

function PreferenceList() {
  const { data: me } = useSuspenseMe();
  const toggle = useUpdatePreferencesMutation();
  const prefs = me.preferences;
  if (!prefs)
    return (
      <p className="text-sm text-muted-foreground">
        Preferences will appear here once the server provides them.
      </p>
    );
  return (
    <ul className="flex flex-col">
      {PREFERENCES.map((p) => (
        <li
          key={p.key}
          className="flex items-center justify-between gap-4 border-t border-border py-4 first:border-0 first:pt-0"
        >
          <div className="min-w-0">
            <div className="text-sm font-semibold">{p.label}</div>
            <div className="text-xs text-muted-foreground">{p.hint}</div>
          </div>
          <Switch
            checked={prefs[p.key]}
            label={p.label}
            onCheckedChange={(v) => toggle.mutate({ [p.key]: v })}
          />
        </li>
      ))}
    </ul>
  );
}

/** The real labels, with only the switches waiting on the saved values. */
function PreferenceListSkeleton() {
  return (
    <ul
      role="status"
      aria-label="Loading preferences…"
      className="flex flex-col"
    >
      {PREFERENCES.map((p) => (
        <li
          key={p.key}
          className="flex items-center justify-between gap-4 border-t border-border py-4 first:border-0 first:pt-0"
        >
          <div className="min-w-0">
            <div className="text-sm font-semibold">{p.label}</div>
            <div className="text-xs text-muted-foreground">{p.hint}</div>
          </div>
          <Skeleton className="h-5 w-9 shrink-0 rounded-full" />
        </li>
      ))}
    </ul>
  );
}

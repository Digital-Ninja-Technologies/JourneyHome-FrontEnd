import type { AppNotification } from "@journeyhome/schemas";
import { Button } from "@journeyhome/ui/components/button";
import { toast } from "@journeyhome/ui/components/toast";
import { cn } from "@journeyhome/ui/lib/utils";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Link } from "@tanstack/react-router";
import {
  AlertCircle,
  Bell,
  Camera,
  Check,
  CreditCard,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  AsyncBoundary,
  NotificationsListSkeleton,
} from "@/components/async-boundary";
import { useSessionUser } from "@/modules/auth/query-options";
import {
  deleteNotification,
  markNotificationRead,
} from "@/modules/notifications/api";
import {
  clearSeenStorage,
  describeNotification,
  formatNotificationTime,
  type NoteTone,
  readSeen,
} from "@/modules/notifications/notifications.utils";
import { useNotifications } from "@/modules/notifications/query-options";
import { MARKETING_URL } from "@/modules/plans/plans.utils";
import { usePlans } from "@/modules/plans/query-options";

const TONE: Record<NoteTone, { icon: typeof Bell; box: string }> = {
  success: { icon: Check, box: "bg-status-active-bg text-status-active" },
  due: { icon: CreditCard, box: "bg-cream text-status-due" },
  alert: {
    icon: AlertCircle,
    box: "bg-status-cancelled-bg text-status-cancelled",
  },
  service: { icon: Camera, box: "bg-status-approved-bg text-status-approved" },
  info: { icon: Bell, box: "bg-status-review-bg text-status-review" },
};

export function NotificationsView() {
  const user = useSessionUser();
  const queryClient = useQueryClient();
  const notesQ = useNotifications();
  const plansQ = usePlans();
  const [seen, setSeen] = useState(() => (user ? readSeen(user.id) : null));

  // Purge legacy local storage tracking keys
  useEffect(() => {
    clearSeenStorage(user?.id);
  }, [user?.id]);

  const markReadMutation = useMutation({
    mutationFn: (id: string) => markNotificationRead(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["notifications"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) => deleteNotification(id),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["notifications"] });
      toast.add({
        type: "success",
        title: "Notification removed",
      });
    },
    onError: (error: Error) => {
      toast.add({
        type: "error",
        title: "Could not remove notification",
        description: error.message,
      });
    },
  });

  const plans = new Map((plansQ.data ?? []).map((p) => [p._id, p]));
  const notes = [...(notesQ.data ?? [])].sort(
    (a, b) => +new Date(b.createdAt) - +new Date(a.createdAt),
  );

  const isUnread = (n: AppNotification) =>
    n.isRead === false ||
    (n.isRead === undefined &&
      (!seen || new Date(n.createdAt) > new Date(seen)));

  const unread = notes.filter((n) => isUnread(n)).length;

  async function markAllRead() {
    const unreadNotes = notes.filter((n) => isUnread(n));
    if (unreadNotes.length === 0) return;
    setSeen(new Date().toISOString());
    for (const note of unreadNotes) {
      void markReadMutation.mutateAsync(note._id);
    }
    toast.add({
      type: "info",
      title: "All notifications marked as read",
    });
  }

  return (
    <main className="flex flex-1 flex-col gap-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="text-sm text-muted-foreground">
            <Link to="/app" className="hover:underline">
              Dashboard
            </Link>{" "}
            / Notifications
          </div>
          <h1 className="page-title">Notifications</h1>
        </div>
        {unread > 0 && (
          <Button
            type="button"
            variant="link"
            size="sm"
            onClick={markAllRead}
            disabled={markReadMutation.isPending}
            className="h-auto p-0 pt-3 text-sm font-semibold text-link hover:text-link-hover"
          >
            Mark all as read ({unread})
          </Button>
        )}
      </header>

      <AsyncBoundary
        isLoading={notesQ.isPending}
        isError={notesQ.isError}
        error={notesQ.error}
        onReset={() => void notesQ.refetch()}
        errorTitle="Couldn't load your notifications"
        loadingFallback={<NotificationsListSkeleton count={4} />}
      >
        {notes.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-foreground/30 p-8">
            <div className="font-serif text-2xl">Nothing yet</div>
            <p className="mt-1 text-sm text-muted-foreground">
              We&rsquo;ll keep you posted here about payments and service
              updates.
            </p>
          </div>
        ) : (
          <ul className="rounded-3xl bg-white px-7 py-2">
            {notes.map((n) => {
              const view = describeNotification(
                n,
                (n as any).plan ? plans.get((n as any).plan) : undefined,
              );
              const { icon: Icon, box } = TONE[view.tone];
              const unreadNow = isUnread(n);
              return (
                <li
                  key={n._id}
                  className="flex items-start justify-between gap-4 border-b border-border py-5 last:border-0"
                >
                  <div className="flex items-start gap-4 min-w-0">
                    <span
                      className={cn(
                        "mt-5 size-2 shrink-0 rounded-full",
                        unreadNow ? "bg-accent" : "bg-transparent",
                      )}
                      aria-label={unreadNow ? "Unread" : undefined}
                    />
                    <span
                      className={cn(
                        "grid size-10 shrink-0 place-items-center rounded-xl",
                        box,
                      )}
                    >
                      <Icon className="size-[18px]" />
                    </span>
                    <div className="min-w-0">
                      <div
                        className={cn(
                          "text-[15px]",
                          unreadNow ? "font-bold" : "font-semibold",
                        )}
                      >
                        {view.title}
                      </div>
                      <div className="text-sm leading-relaxed text-ink-soft">
                        {view.body}{" "}
                        {view.link && (
                          <Link
                            to={view.link.to as any}
                            onClick={() => {
                              if (unreadNow) markReadMutation.mutate(n._id);
                            }}
                            className="font-semibold text-link underline"
                          >
                            {view.link.label}
                          </Link>
                        )}
                        {view.policy && (
                          <>
                            {" "}
                            <a
                              href={`${MARKETING_URL}/terms`}
                              className="font-semibold text-link underline"
                            >
                              Read the policy
                            </a>
                          </>
                        )}
                      </div>
                      <div className="mt-1 text-xs text-muted-foreground">
                        {formatNotificationTime(n.createdAt)}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {unreadNow && (
                      <Button
                        type="button"
                        variant="ghost"
                        size="xs"
                        onClick={() => markReadMutation.mutate(n._id)}
                        disabled={markReadMutation.isPending}
                        className="text-xs text-muted-foreground hover:text-foreground"
                      >
                        Mark read
                      </Button>
                    )}
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      aria-label="Delete notification"
                      onClick={() => deleteMutation.mutate(n._id)}
                      disabled={deleteMutation.isPending}
                      className="size-8 text-muted-foreground hover:text-destructive"
                    >
                      <Trash2 className="size-4" />
                    </Button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </AsyncBoundary>
    </main>
  );
}

export default NotificationsView;

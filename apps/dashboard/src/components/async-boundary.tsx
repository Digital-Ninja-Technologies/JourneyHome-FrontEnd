import { ApiError } from "@journeyhome/api-client";
import { Button, buttonVariants } from "@journeyhome/ui/components/button";
import { Skeleton } from "@journeyhome/ui/components/skeleton";
import { cn } from "@journeyhome/ui/lib/utils";
import { useQueryErrorResetBoundary } from "@tanstack/react-query";
import { AlertCircle, RefreshCw } from "lucide-react";
import { Component, type ReactNode, Suspense } from "react";

export * from "./skeletons";

export interface FallbackProps {
  error: unknown;
  resetErrorBoundary: () => void;
}

interface ErrorBoundaryProps {
  children: ReactNode;
  fallbackRender?: (props: FallbackProps) => ReactNode;
  onReset?: () => void;
}

interface ErrorBoundaryState {
  hasError: boolean;
  error: unknown;
}

export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  override state: ErrorBoundaryState = { hasError: false, error: null };

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    return { hasError: true, error };
  }

  resetErrorBoundary = () => {
    this.props.onReset?.();
    this.setState({ hasError: false, error: null });
  };

  override render() {
    if (this.state.hasError) {
      if (this.props.fallbackRender) {
        return this.props.fallbackRender({
          error: this.state.error,
          resetErrorBoundary: this.resetErrorBoundary,
        });
      }
      return null;
    }
    return this.props.children;
  }
}

const isUnauthorized = (error: unknown) =>
  error instanceof ApiError && error.status === 401;

export interface ComponentErrorStateProps {
  title?: string;
  description?: string;
  error?: unknown;
  onRetry?: () => void;
}

export function ComponentErrorState({
  title = "Unable to load content",
  description,
  error,
  onRetry,
}: ComponentErrorStateProps) {
  const message =
    description ||
    (error instanceof Error ? error.message : "An unexpected error occurred.");

  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-2xl border border-border/60 bg-card p-8 text-center shadow-sm"
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-status-cancelled-bg text-status-cancelled">
        <AlertCircle className="h-6 w-6" />
      </div>
      <h3 className="font-sans text-base font-bold text-foreground">{title}</h3>
      <p className="mt-1 max-w-md text-sm text-muted-foreground">{message}</p>
      {onRetry && (
        <Button
          type="button"
          onClick={onRetry}
          variant="outline"
          size="sm"
          className="mt-4 gap-2"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Try again
        </Button>
      )}
    </div>
  );
}

export function UnauthorizedErrorState() {
  return (
    <div
      role="alert"
      className="flex flex-col items-center justify-center rounded-2xl border border-border/60 bg-card p-8 text-center shadow-sm"
    >
      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-status-cancelled-bg text-status-cancelled">
        <AlertCircle className="h-6 w-6" />
      </div>
      <h3 className="font-sans text-base font-bold text-foreground">
        Session Expired
      </h3>
      <p className="mt-1 max-w-md text-sm text-muted-foreground">
        Your session has ended. Please sign in again to continue.
      </p>
      <a
        href="/login"
        className={cn(buttonVariants({ variant: "default" }), "mt-4")}
      >
        Sign in
      </a>
    </div>
  );
}

export function DefaultLoadingFallback() {
  return (
    <div
      role="status"
      aria-label="Loading..."
      className="flex w-full flex-col gap-4 rounded-3xl border border-border bg-white p-6 shadow-sm"
    >
      <div className="flex items-center justify-between">
        <Skeleton className="h-6 w-1/3 rounded-lg" />
        <Skeleton className="h-5 w-16 rounded-full" />
      </div>
      <div className="flex flex-col gap-2.5 pt-2">
        <Skeleton className="h-4 w-full rounded-md" />
        <Skeleton className="h-4 w-5/6 rounded-md" />
        <Skeleton className="h-4 w-2/3 rounded-md" />
      </div>
    </div>
  );
}

export interface AsyncBoundaryProps {
  children: ReactNode;
  /** Shown while suspended, or while `isLoading` is true. Match the content's shape. */
  loadingFallback?: ReactNode;
  /** Replaces the default error card; a function receives the error and a retry. */
  errorFallback?: ReactNode | ((props: FallbackProps) => ReactNode);
  /** Heading for the default error card, e.g. "Couldn't load payments". */
  errorTitle?: string;
  /** Runs on "Try again". In `isError` mode, pass the query's `refetch`. */
  onReset?: () => void;
  /** Non-suspense mode: pass a query's state directly. */
  isLoading?: boolean;
  isError?: boolean;
  error?: unknown;
}

/**
 * Loading and error wrapper for anything that fetches data. Wrap each section
 * that loads on its own, so the rest of the page (header, filters) stays put.
 *
 * Two modes:
 * - Suspense (default): children read data with `useSuspenseQuery`, so it is
 *   never undefined and no pending/empty branches are needed. Use it for data
 *   that loads once per page: details, summaries, short lists.
 * - Pending state: pass `isLoading` / `isError` / `error` from `useQuery`. Use
 *   it for paginated or filtered queries that keep the previous page on screen
 *   (`placeholderData: keepPreviousData`) while the next one loads.
 *
 * Start the fetch in the route's `loader` (not awaited) so it runs while the
 * route code loads, or on link hover.
 */
export function AsyncBoundary({
  children,
  loadingFallback = <DefaultLoadingFallback />,
  errorFallback,
  errorTitle,
  onReset,
  isLoading,
  isError,
  error,
}: AsyncBoundaryProps) {
  const { reset } = useQueryErrorResetBoundary();

  const handleReset = () => {
    reset();
    onReset?.();
  };

  const renderError = (props: FallbackProps) => {
    if (typeof errorFallback === "function") return errorFallback(props);
    if (errorFallback) return errorFallback;
    if (isUnauthorized(props.error)) return <UnauthorizedErrorState />;
    return (
      <ComponentErrorState
        title={errorTitle}
        error={props.error}
        onRetry={props.resetErrorBoundary}
      />
    );
  };

  if (isLoading) return <>{loadingFallback}</>;

  if (isError) {
    return <>{renderError({ error, resetErrorBoundary: handleReset })}</>;
  }

  return (
    <ErrorBoundary onReset={handleReset} fallbackRender={renderError}>
      <Suspense fallback={loadingFallback}>{children}</Suspense>
    </ErrorBoundary>
  );
}

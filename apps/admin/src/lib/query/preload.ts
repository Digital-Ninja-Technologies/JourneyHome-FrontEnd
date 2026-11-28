import type {
  DefaultError,
  QueryClient,
  QueryExecuteOptions,
  QueryKey,
} from "@tanstack/react-query";

/**
 * Starts a query from a route loader without holding up the page: the view
 * renders straight away and its AsyncBoundary shows the skeleton until the
 * data arrives (streamed during SSR). Errors are left to that boundary, so
 * they're swallowed here rather than surfacing as unhandled rejections.
 */
export function preload<
  TQueryFnData,
  TError = DefaultError,
  TData = TQueryFnData,
  TQueryData = TQueryFnData,
  TQueryKey extends QueryKey = QueryKey,
  TPageParam = never,
>(
  queryClient: QueryClient,
  options: QueryExecuteOptions<
    TQueryFnData,
    TError,
    TData,
    TQueryData,
    TQueryKey,
    TPageParam
  >,
) {
  queryClient.query(options).catch(() => {});
}

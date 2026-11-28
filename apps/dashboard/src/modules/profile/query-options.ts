import {
  queryOptions,
  useQuery,
  useSuspenseQuery,
} from "@tanstack/react-query";
import { useSessionUser } from "@/modules/auth/query-options";
import { fetchMe } from "./api";

export const meQueryOptions = (userId?: string) =>
  queryOptions({
    queryKey: ["me", userId] as const,
    queryFn: () => fetchMe(),
    staleTime: 60_000,
    retry: false,
  });

export function useMe() {
  const user = useSessionUser();
  return useQuery(meQueryOptions(user?.id));
}

/** Suspense variant, for components inside an <AsyncBoundary>. */
export function useSuspenseMe() {
  const user = useSessionUser();
  return useSuspenseQuery(meQueryOptions(user?.id));
}

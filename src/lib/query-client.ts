import { QueryClient } from "@tanstack/react-query";

export function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
        retry: 3,
        networkMode: "offlineFirst",
        refetchOnWindowFocus: false,
      },
      mutations: {
        networkMode: "offlineFirst",
      },
    },
  });
}

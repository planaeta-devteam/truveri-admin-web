import { DefaultOptions, QueryClient } from "@tanstack/react-query";

export const STALE_TIME = 60 * 1000;

const getQueryClient = () => {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: STALE_TIME,
        retry: 1,
        refetchOnWindowFocus: true,
      },
    } as DefaultOptions,
  });
};

export default getQueryClient;

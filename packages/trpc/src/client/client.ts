import { QueryClient } from '@tanstack/react-query';
import { type CreateTRPCReact, createTRPCReact, httpBatchLink } from '@trpc/react-query';

import type { AppRouter } from '@kata/trpc/router';

export const trpc: CreateTRPCReact<AppRouter, object> = createTRPCReact<AppRouter, object>();

export const queryClient = new QueryClient();

export const createTrpcClient = (url: string) => {
  return trpc.createClient({
    links: [
      httpBatchLink({
        url,
      }),
    ],
  });
};

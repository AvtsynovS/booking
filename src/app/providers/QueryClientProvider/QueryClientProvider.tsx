import {
  MutationCache,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from '@tanstack/react-query';

import {
  handleGlobalApiError,
  handleGlobalApiSuccess,
} from './handleGlobalApi';

import type { PropsWithChildren } from 'react';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { refetchOnWindowFocus: false },
  },

  queryCache: new QueryCache({
    onSuccess(_, query) {
      handleGlobalApiSuccess(
        query.meta?.success
          ? {
              success: {
                title: query.meta.success.title,
                description: query.meta.success.description,
              },
            }
          : undefined,
      );
    },
    onError(error, query) {
      handleGlobalApiError(
        error,
        query.meta?.error
          ? {
              error: {
                title: query.meta.error.title,
                description: query.meta.error.description,
              },
            }
          : undefined,
      );
    },
  }),

  mutationCache: new MutationCache({
    onSuccess(_, __, ___, mutation) {
      handleGlobalApiSuccess(
        mutation.meta?.success
          ? {
              success: {
                title: mutation.meta.success.title,
                description: mutation.meta.success.description,
              },
            }
          : undefined,
      );
    },
    onError(error, _, __, mutation) {
      handleGlobalApiError(
        error,
        mutation.meta?.error
          ? {
              error: {
                title: mutation.meta.error.title,
                description: mutation.meta.error.description,
              },
            }
          : undefined,
      );
    },
  }),
});

export const TanQueryClientProvider = ({ children }: PropsWithChildren) => {
  return (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  );
};

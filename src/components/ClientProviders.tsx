'use client';

import { ReactNode } from 'react';
import { ErrorBoundary } from './ErrorBoundary';
import QueryProvider from '@/lib/providers/query-provider';

export function ClientProviders({ children }: { children: ReactNode }) {
  return (
    <ErrorBoundary>
      <QueryProvider>
        {children}
      </QueryProvider>
    </ErrorBoundary>
  );
}
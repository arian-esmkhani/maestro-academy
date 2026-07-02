'use client';

import { usePathname } from 'next/navigation';
import { AppLayout } from '@/app/components/layout/app-layout';
import { ReactNode } from 'react';

export function AuthLayoutWrapper({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const isAuthPage = pathname === '/login' || pathname === '/register' || pathname?.startsWith('/harmonia/login');

  if (isAuthPage) {
    return <>{children}</>;
  }

  return <AppLayout>{children}</AppLayout>;
}


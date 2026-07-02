'use client';

import { TooltipProvider } from '@/app/components/ui/tooltip';
import { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  return (
    <TooltipProvider delayDuration={200}>
      {children}
    </TooltipProvider>
  );
}


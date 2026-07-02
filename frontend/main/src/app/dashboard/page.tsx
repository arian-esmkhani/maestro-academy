import { Suspense } from 'react';
import { Dashboard } from '@/app/components/dashboard/dashboard';
import { DashboardSkeleton } from '@/app/components/skeletons/dashboard-skeleton';

export default function DashboardPage() {
  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <Dashboard />
    </Suspense>
  );
}
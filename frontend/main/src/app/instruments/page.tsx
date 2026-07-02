import { Suspense } from 'react';
import { InstrumentsPageContent } from '@/app/components/instruments/instruments-page-content';
import { InstrumentsSkeleton } from '@/app/components/skeletons/instruments-skeleton';

export default function InstrumentsPage() {
  return (
    <Suspense fallback={<InstrumentsSkeleton />}>
      <InstrumentsPageContent />
    </Suspense>
  );
}
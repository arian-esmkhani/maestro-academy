import { Suspense } from 'react';
import { HomePage } from '@/app/components/home/home-page';
import { HomeSkeleton } from '@/app/components/skeletons/home-skeleton';

export default function Home() {
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <HomePage />
    </Suspense>
  );
}
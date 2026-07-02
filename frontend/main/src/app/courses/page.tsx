import { Suspense } from 'react';
import { CoursesPageContent } from '@/app/components/courses/courses-page-content';
import { CoursesSkeleton } from '@/app/components/skeletons/courses-skeleton';

export default function CoursesPage() {
  return (
    <Suspense fallback={<CoursesSkeleton />}>
      <CoursesPageContent />
    </Suspense>
  );
}
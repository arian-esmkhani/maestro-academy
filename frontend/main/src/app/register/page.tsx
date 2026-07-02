import { Suspense } from 'react';
import { RegisterPageContent } from '@/app/components/auth/register-page-content';
import { AuthSkeleton } from '@/app/components/skeletons/auth-skeleton';

export default function RegisterPage() {
  return (
    <Suspense fallback={<AuthSkeleton />}>
      <RegisterPageContent />
    </Suspense>
  );
}


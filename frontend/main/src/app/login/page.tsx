import { Suspense } from 'react';
import { LoginPageContent } from '@/app/components/auth/login-page-content';
import { AuthSkeleton } from '@/app/components/skeletons/auth-skeleton';

export default function LoginPage() {
  return (
    <Suspense fallback={<AuthSkeleton />}>
      <LoginPageContent />
    </Suspense>
  );
}


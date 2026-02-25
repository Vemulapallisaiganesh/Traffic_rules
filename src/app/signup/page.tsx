'use client';

import { UnifiedAuth } from '@/components/auth/unified-auth';
import { PublicHeader } from '@/components/layout/public-header';

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50">
      <PublicHeader />
      <div className="w-full flex justify-center p-4 mt-16">
        <UnifiedAuth initialMode="signup" />
      </div>
    </div>
  );
}
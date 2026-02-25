'use client';

import { UnifiedAuth } from '@/components/auth/unified-auth';
import { LanguageSwitcher } from '@/components/language-switcher';
import Link from 'next/link';
import { Shield } from 'lucide-react';

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 p-4">
      <header className="fixed top-0 left-0 right-0 p-4 z-[200]">
        <div className="container mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-foreground">
            <Shield className="h-7 w-7 text-primary" />
            <span className="font-bold text-lg hidden sm:inline-block">
              RoadWise Compliance
            </span>
          </Link>
          <LanguageSwitcher />
        </div>
      </header>
      <div className="w-full flex justify-center">
        <UnifiedAuth initialMode="signup" />
      </div>
    </div>
  );
}

'use client';

import { UnifiedAuth } from '@/components/auth/unified-auth';
import { LanguageSwitcher } from '@/components/language-switcher';
import Link from 'next/link';
import { Shield } from 'lucide-react';
import { PillNav } from '@/components/layout/pill-nav';

export default function SignupPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50">
      <header className="fixed top-0 left-0 right-0 z-[200] bg-primary shadow-md text-white px-4 md:px-6">
        <div className="container mx-auto flex h-16 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2 text-white">
            <Shield className="h-7 w-7" />
            <span className="font-bold text-lg hidden sm:inline-block tracking-tight">
              RoadWise Compliance
            </span>
          </Link>
          
          <div className="hidden md:flex flex-1 justify-center">
            <PillNav />
          </div>
          
          <div className="flex items-center gap-2 shrink-0">
            <LanguageSwitcher />
          </div>
        </div>
      </header>
      <div className="w-full flex justify-center p-4 mt-16">
        <UnifiedAuth initialMode="signup" />
      </div>
    </div>
  );
}

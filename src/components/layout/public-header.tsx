'use client';

import Link from 'next/link';
import { Shield } from 'lucide-react';
import { PillNav } from './pill-nav';
import { LanguageSwitcher } from '@/components/language-switcher';
import { useLanguage } from '@/hooks/use-language';
import { translations } from '@/lib/i18n';

export function PublicHeader() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <header className="sticky top-0 z-[200] w-full border-b bg-primary shadow-lg text-primary-foreground px-4 md:px-6">
      <div className="container mx-auto flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Shield className="h-8 w-8 text-white" />
          <span className="font-bold text-xl hidden sm:inline-block tracking-tight text-white">
            {t.appName}
          </span>
        </Link>
        
        <div className="flex-1 flex justify-center">
          <PillNav />
        </div>
        
        <div className="flex items-center gap-2 shrink-0">
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
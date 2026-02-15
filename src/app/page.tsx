'use client';

import Link from 'next/link';
import { LoginForm } from '@/components/auth/login-form';
import { GovernmentSealIcon } from '@/components/icons';
import { LanguageSwitcher } from '@/components/language-switcher';
import { useLanguage } from '@/hooks/use-language';
import { translations } from '@/lib/i18n';

const navLinks = [
  { href: '#', label: 'about' },
  { href: '#', label: 'services' },
  { href: '#', label: 'feedback' },
  { href: '#', label: 'contact' },
];

export default function Home() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <Link href="/" className="flex items-center gap-2 mr-6">
            <GovernmentSealIcon className="h-8 w-8 text-primary" />
            <span className="font-bold hidden sm:inline-block">{t.appName}</span>
          </Link>
          <nav className="flex items-center gap-4 text-sm lg:gap-6 flex-grow">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-muted-foreground transition-colors hover:text-foreground"
              >
                {t.nav[link.label as keyof typeof t.nav]}
              </Link>
            ))}
          </nav>
          <LanguageSwitcher />
        </div>
      </header>
      <main className="flex-1">
        <div className="container relative py-12 md:py-24 lg:py-32">
          <div className="mx-auto flex max-w-[980px] flex-col items-center gap-2">
            <GovernmentSealIcon className="h-16 w-16 text-primary" />
            <h1 className="text-center text-3xl font-bold md:text-5xl font-headline">
              {t.appName}
            </h1>
            <p className="max-w-[750px] text-center text-lg text-muted-foreground">
              {t.appDescription}
            </p>
          </div>
          <div className="mx-auto mt-8 max-w-md">
            <LoginForm />
          </div>
        </div>
      </main>
      <footer className="py-6 md:px-8 md:py-0 border-t">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            &copy; {new Date().getFullYear()} {t.footer.copyright}
          </p>
        </div>
      </footer>
    </div>
  );
}

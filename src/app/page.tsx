'use client';

import Link from 'next/link';
import Image from 'next/image';
import {
  Shield,
  ShieldCheck,
  Scale,
  Home as HomeIcon,
  Info,
  MessageSquare,
  Phone,
} from 'lucide-react';
import { LoginForm } from '@/components/auth/login-form';
import { LanguageSwitcher } from '@/components/language-switcher';
import { useLanguage } from '@/hooks/use-language';
import { translations } from '@/lib/i18n';
import placeholderImages from '@/lib/placeholder-images.json';

const navLinks = [
  { href: '#', label: 'home', icon: HomeIcon },
  { href: '#', label: 'about', icon: Info },
  { href: '#', label: 'feedback', icon: MessageSquare },
  { href: '#', label: 'contact', icon: Phone },
];

export default function Home() {
  const { language } = useLanguage();
  const t = translations[language];

  const slowDownImage = placeholderImages.placeholderImages.find(
    (p) => p.id === 'slow-down-sign'
  );

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b bg-primary text-primary-foreground">
        <div className="container flex h-16 items-center">
          <Link href="/" className="flex items-center gap-2 mr-6">
            <Shield className="h-7 w-7" />
            <span className="font-bold text-lg hidden sm:inline-block">
              {t.appName}
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-4 text-sm lg:gap-6 flex-grow">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="flex items-center gap-1.5 text-primary-foreground/80 transition-colors hover:text-primary-foreground"
              >
                <link.icon className="h-4 w-4" />
                {t.nav[link.label as keyof typeof t.nav]}
              </Link>
            ))}
          </nav>
          <div className="flex-grow md:hidden"></div>
          <LanguageSwitcher />
        </div>
      </header>
      <main className="flex-1">
        <div className="container relative py-12 md:py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 lg:gap-24 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                  Traffic Awareness & Compliance Enforcement
                </h1>
                <p className="max-w-2xl text-lg text-muted-foreground">
                  {t.appDescription}
                </p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-card p-4 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <ShieldCheck className="h-6 w-6 text-primary" />
                    <h3 className="font-semibold">Mandatory Education</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Violation-service related modules and assessments.
                  </p>
                </div>
                <div className="bg-card p-4 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <Scale className="h-6 w-6 text-primary" />
                    <h3 className="font-semibold">Legal Clearance</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Unlock & clear payments through verified learning.
                  </p>
                </div>
              </div>
              <div className="relative rounded-lg overflow-hidden shadow-lg group">
                {slowDownImage && (
                  <Image
                    src={slowDownImage.imageUrl}
                    alt={slowDownImage.description}
                    width={600}
                    height={400}
                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={slowDownImage.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-0 p-6">
                  <p className="text-white font-semibold text-lg">
                    Empowering citizens through safety education.
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-12 lg:mt-0">
              <LoginForm />
            </div>
          </div>
        </div>
      </main>
      <footer className="py-6 md:px-8 md:py-0 border-t bg-secondary/50">
        <div className="container flex flex-col items-center justify-between gap-4 md:h-24 md:flex-row">
          <nav className="flex items-center gap-4 text-sm lg:gap-6">
            <Link
              href="#"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              ABOUT PORTAL
            </Link>
            <Link
              href="#"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              CITIZEN FEEDBACK
            </Link>
            <Link
              href="#"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              CONTACT SUPPORT
            </Link>
          </nav>
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            &copy; {new Date().getFullYear()} {t.footer.copyright}
          </p>
        </div>
      </footer>
    </div>
  );
}

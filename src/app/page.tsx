'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useEffect, useState } from 'react';
import {
  Shield,
  ShieldCheck,
  Scale,
  Home as HomeIcon,
  Info,
  MessageSquare,
  Phone,
  LogIn,
  UserPlus,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { LanguageSwitcher } from '@/components/language-switcher';
import { useLanguage } from '@/hooks/use-language';
import { translations } from '@/lib/i18n';
import placeholderImages from '@/lib/placeholder-images.json';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { TiltedCard } from '@/components/ui/tilted-card';

const navLinks = [
  { href: '#', label: 'home', icon: HomeIcon },
  { href: '#', label: 'about', icon: Info },
  { href: '#', label: 'feedback', icon: MessageSquare },
  { href: '#', label: 'contact', icon: Phone },
];

export default function Home() {
  const { language } = useLanguage();
  const t = translations[language];
  const [currentYear, setCurrentYear] = useState<number | null>(null);

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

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
      <main className="flex-1 overflow-hidden">
        <div className="container relative py-12 md:py-20 lg:py-24">
          <div className="grid lg:grid-cols-2 lg:gap-24 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-slate-900">
                  Traffic Awareness & Compliance Enforcement
                </h1>
                <p className="max-w-2xl text-lg text-muted-foreground">
                  {t.appDescription}
                </p>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-card p-5 rounded-xl border shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <ShieldCheck className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold">Mandatory Education</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Violation-service related modules and assessments to ensure road safety.
                  </p>
                </div>
                <div className="bg-card p-5 rounded-xl border shadow-sm hover:shadow-md transition-shadow">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-primary/10 rounded-lg">
                      <Scale className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold">Legal Clearance</h3>
                  </div>
                  <p className="text-sm text-muted-foreground mt-2">
                    Unlock and clear payments through verified learning and certification.
                  </p>
                </div>
              </div>
              
              {/* Tilted Hero Visual */}
              <div className="perspective-1000 hidden lg:block">
                <TiltedCard tiltMax={10}>
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl group bg-muted aspect-[16/10]">
                    {slowDownImage && (
                      <Image
                        src={slowDownImage.imageUrl}
                        alt={slowDownImage.description}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        data-ai-hint={slowDownImage.imageHint}
                        priority
                        fetchPriority="high"
                        sizes="(max-width: 1024px) 100vw, 800px"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-0 p-8">
                      <p className="text-white font-bold text-xl md:text-2xl leading-tight max-w-md">
                        Empowering citizens through advanced safety education.
                      </p>
                    </div>
                  </div>
                </TiltedCard>
              </div>
            </div>

            <div className="mt-12 lg:mt-0 flex flex-col items-center relative">
              {/* Decorative background element for the card */}
              <div className="absolute -z-10 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[100px] -right-24 top-1/2 -translate-y-1/2 pointer-events-none animate-pulse"></div>
              
               <Card className="shadow-[0_20px_50px_rgba(0,0,0,0.1)] rounded-[2rem] text-center w-full max-w-[480px] relative z-10 border-none bg-white/95 backdrop-blur-md overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-700">
                <CardHeader className="pt-12 pb-6 px-10">
                    <CardTitle className="text-4xl font-extrabold tracking-tight text-slate-900 mb-3 leading-tight">
                        {t.portalAccess.title}
                    </CardTitle>
                    <CardDescription className="text-lg text-slate-500 leading-relaxed px-4">
                        {t.portalAccess.description}
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-5 pb-12 px-10">
                    <Button 
                      asChild 
                      size="lg" 
                      className="h-14 text-lg font-bold rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90"
                    >
                        <Link href="/login" className="flex items-center justify-center gap-3">
                          <LogIn className="h-6 w-6" /> 
                          {t.portalAccess.login}
                        </Link>
                    </Button>
                    <Button 
                      asChild 
                      variant="secondary" 
                      size="lg" 
                      className="h-14 text-lg font-bold rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] bg-slate-100 hover:bg-slate-200 text-slate-900 border-none"
                    >
                        <Link href="/signup" className="flex items-center justify-center gap-3">
                          <UserPlus className="h-6 w-6" /> 
                          {t.portalAccess.signup}
                        </Link>
                    </Button>
                </CardContent>
              </Card>
              
              <div className="mt-8 flex items-center gap-2 text-sm font-medium text-slate-400">
                <Shield className="h-4 w-4" />
                <span>Secure Government Gateway</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="py-8 md:px-8 border-t bg-slate-50">
        <div className="container flex flex-col items-center justify-between gap-6 md:h-24 md:flex-row">
          <nav className="flex items-center gap-8 text-sm font-semibold text-slate-500">
            <Link
              href="#"
              className="transition-colors hover:text-primary"
            >
              ABOUT PORTAL
            </Link>
            <Link
              href="#"
              className="transition-colors hover:text-primary"
            >
              CITIZEN FEEDBACK
            </Link>
            <Link
              href="#"
              className="transition-colors hover:text-primary"
            >
              CONTACT SUPPORT
            </Link>
          </nav>
          <p className="text-center text-sm font-medium leading-loose text-slate-400 md:text-left">
            &copy; {currentYear ?? '...'} {t.footer.copyright}
          </p>
        </div>
      </footer>
    </div>
  );
}

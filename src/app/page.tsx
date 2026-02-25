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
                <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl text-slate-900 leading-[1.1]">
                  {language === 'te' ? 'ట్రాఫిక్ అవగాహన & నిబంధనల అమలు' : language === 'hi' ? 'यातायात जागरूकता और अनुपालन प्रवर्तन' : 'Traffic Awareness & Compliance Enforcement'}
                </h1>
                <p className="max-w-2xl text-lg text-muted-foreground leading-relaxed">
                  {t.appDescription}
                </p>
              </div>
              
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="bg-card p-6 rounded-2xl border shadow-sm hover:shadow-md transition-all duration-300 group">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
                      <ShieldCheck className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-bold text-lg">
                      {language === 'te' ? 'తప్పనిసరి విద్య' : language === 'hi' ? 'अनिवार्य शिक्षा' : 'Mandatory Education'}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
                    {language === 'te' ? 'రహదారి భద్రతను నిర్ధారించడానికి ఉల్లంఘన-సేవ సంబంధిత మాడ్యూల్స్ మరియు మదింపులు.' : language === 'hi' ? 'सड़क सुरक्षा सुनिश्चित करने के लिए उल्लंघन-सेवा से संबंधित मॉड्यूल और मूल्यांकन।' : 'Violation-service related modules and assessments to ensure road safety.'}
                  </p>
                </div>
                <div className="bg-card p-6 rounded-2xl border shadow-sm hover:shadow-md transition-all duration-300 group">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-colors">
                      <Scale className="h-7 w-7 text-primary" />
                    </div>
                    <h3 className="font-bold text-lg">
                      {language === 'te' ? 'చట్టపరమైన క్లియరెన్స్' : language === 'hi' ? 'कानूनी निकासी' : 'Legal Clearance'}
                    </h3>
                  </div>
                  <p className="text-sm text-muted-foreground mt-4 leading-relaxed">
                    {language === 'te' ? 'ధృవీకరించబడిన అభ్యాసం మరియు ధృవీకరణ ద్వారా చెల్లింపులను అన్‌లాక్ చేయండి మరియు క్లియర్ చేయండి.' : language === 'hi' ? 'सत्यापित शिक्षण और प्रमाणन के माध्यम से भुगतान अनलॉक करें और साफ़ करें।' : 'Unlock and clear payments through verified learning and certification.'}
                  </p>
                </div>
              </div>
              
              {/* Tilted Hero Visual */}
              <div className="perspective-1000 hidden lg:block">
                <TiltedCard tiltMax={8}>
                  <div className="relative rounded-3xl overflow-hidden shadow-2xl group bg-muted aspect-[16/10]">
                    {slowDownImage && (
                      <Image
                        src={slowDownImage.imageUrl}
                        alt={slowDownImage.description}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        data-ai-hint={slowDownImage.imageHint}
                        priority
                        fetchPriority="high"
                        sizes="(max-width: 1024px) 100vw, 800px"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                    <div className="absolute bottom-0 p-10">
                      <p className="text-white font-bold text-2xl md:text-3xl leading-tight max-w-md">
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
              
               <Card className="shadow-[0_20px_60px_rgba(0,0,0,0.12)] rounded-[2.5rem] text-center w-full max-w-[480px] relative z-10 border-none bg-white/95 backdrop-blur-md overflow-hidden animate-in fade-in slide-in-from-bottom-8 duration-700">
                <CardHeader className="pt-14 pb-8 px-12">
                    <CardTitle className="text-4xl font-extrabold tracking-tight text-slate-900 mb-4 leading-tight">
                        {t.portalAccess.title}
                    </CardTitle>
                    <CardDescription className="text-lg text-slate-500 leading-relaxed">
                        {t.portalAccess.description}
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-6 pb-14 px-12">
                    <Button 
                      asChild 
                      size="lg" 
                      className="h-16 text-xl font-bold rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-primary/25 bg-primary hover:bg-primary/95"
                    >
                        <Link href="/login" className="flex items-center justify-center gap-4">
                          <LogIn className="h-7 w-7" /> 
                          {t.portalAccess.login}
                        </Link>
                    </Button>
                    <Button 
                      asChild 
                      variant="secondary" 
                      size="lg" 
                      className="h-16 text-xl font-bold rounded-2xl transition-all hover:scale-[1.02] active:scale-[0.98] bg-slate-100 hover:bg-slate-200 text-slate-900 border-none"
                    >
                        <Link href="/signup" className="flex items-center justify-center gap-4">
                          <UserPlus className="h-7 w-7" /> 
                          {t.portalAccess.signup}
                        </Link>
                    </Button>
                </CardContent>
              </Card>
              
              <div className="mt-10 flex items-center gap-3 text-sm font-bold text-slate-400 tracking-wider uppercase">
                <Shield className="h-5 w-5" />
                <span>SECURE GOVERNMENT GATEWAY</span>
              </div>
            </div>
          </div>
        </div>
      </main>
      <footer className="py-12 md:px-12 border-t bg-slate-50">
        <div className="container flex flex-col items-center justify-between gap-8 md:h-24 md:flex-row">
          <nav className="flex flex-wrap justify-center items-center gap-10 text-sm font-bold text-slate-500 tracking-widest uppercase">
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
          <p className="text-center text-sm font-semibold leading-loose text-slate-400 md:text-left">
            &copy; {currentYear ?? '...'} {t.footer.copyright}
          </p>
        </div>
      </footer>
    </div>
  );
}

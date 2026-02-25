'use client';

import { PublicHeader } from '@/components/layout/public-header';
import { useLanguage } from '@/hooks/use-language';
import { translations } from '@/lib/i18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Info, Scale, Users } from 'lucide-react';

export default function AboutPage() {
  const { language } = useLanguage();
  const t = translations[language].aboutPage;

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <PublicHeader />
      <main className="flex-1 py-12 px-4 md:py-20">
        <div className="container mx-auto max-w-4xl space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              {t.title}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t.description}
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-none shadow-md bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Shield className="h-6 w-6 text-primary" />
                  {t.missionTitle}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {t.missionText}
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Scale className="h-6 w-6 text-primary" />
                  {t.legalTitle}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {t.legalText}
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Users className="h-6 w-6 text-primary" />
                  {t.citizenTitle}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {t.citizenText}
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Info className="h-6 w-6 text-primary" />
                  {t.transparencyTitle}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  {t.transparencyText}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

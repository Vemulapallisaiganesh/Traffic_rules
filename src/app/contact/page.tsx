'use client';

import { PublicHeader } from '@/components/layout/public-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';
import { translations } from '@/lib/i18n';

export default function ContactPage() {
  const { language } = useLanguage();
  const t = translations[language].contactPage;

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
            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Phone className="h-6 w-6 text-primary" />
                  {t.helplineTitle}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="font-semibold text-lg text-slate-700">{t.tollFree}</p>
                <p className="text-muted-foreground">{t.regional}</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Mail className="h-6 w-6 text-primary" />
                  {t.emailTitle}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="font-semibold text-lg text-slate-700">{t.mainEmail}</p>
                <p className="text-muted-foreground">{t.altEmail}</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <MapPin className="h-6 w-6 text-primary" />
                  {t.officeTitle}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-slate-700 font-medium leading-relaxed">
                  {t.address}
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Clock className="h-6 w-6 text-primary" />
                  {t.hoursTitle}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-slate-700 font-medium">{t.hoursWeekday}</p>
                <p className="text-muted-foreground">{t.hoursSat}</p>
                <p className="text-muted-foreground">{t.hoursSun}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}

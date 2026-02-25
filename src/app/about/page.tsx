'use client';

import { PublicHeader } from '@/components/layout/public-header';
import { useLanguage } from '@/hooks/use-language';
import { translations } from '@/lib/i18n';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Shield, Info, Scale, Users } from 'lucide-react';

export default function AboutPage() {
  const { language } = useLanguage();
  const t = translations[language];

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <PublicHeader />
      <main className="flex-1 py-12 px-4 md:py-20">
        <div className="container mx-auto max-w-4xl space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              About RoadWise Compliance
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A comprehensive digital ecosystem dedicated to improving road safety through education, awareness, and transparent compliance enforcement.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-none shadow-md bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Shield className="h-6 w-6 text-primary" />
                  Our Mission
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  To significantly reduce road accidents and fatalities by ensuring that traffic violators are educated on safe driving practices before they re-enter the road system.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Scale className="h-6 w-6 text-primary" />
                  Legal Framework
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Operating under the Motor Vehicles Act, 1988, our portal streamlines the process of compliance, making it easier for citizens to rectify violations through a structured educational path.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Users className="h-6 w-6 text-primary" />
                  Citizen Centric
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  We provide a transparent, multi-lingual interface that allows every citizen to understand their violations and the steps required to regain full compliance.
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md bg-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Info className="h-6 w-6 text-primary" />
                  Transparency
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground leading-relaxed">
                  Every step of the compliance journey is tracked and verified, ensuring a fair and consistent process for all vehicle owners and drivers.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
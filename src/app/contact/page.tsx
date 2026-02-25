'use client';

import { PublicHeader } from '@/components/layout/public-header';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <PublicHeader />
      <main className="flex-1 py-12 px-4 md:py-20">
        <div className="container mx-auto max-w-4xl space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
              Contact Support
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Need assistance with your compliance path? Our support team is here to help you navigate the portal.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Phone className="h-6 w-6 text-primary" />
                  Helpline Numbers
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="font-semibold text-lg text-slate-700">Toll Free: 1800-425-XXXX</p>
                <p className="text-muted-foreground">Regional Support: +91 40-2345-XXXX</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Mail className="h-6 w-6 text-primary" />
                  Email Support
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="font-semibold text-lg text-slate-700">support@roadwise.gov.in</p>
                <p className="text-muted-foreground">compliance@trafficsafety.gov.in</p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <MapPin className="h-6 w-6 text-primary" />
                  Head Office
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-slate-700 font-medium">
                  Road Safety Department Headquarters,<br />
                  Government Buildings, Secretariat Road,<br />
                  Hyderabad, Telangana 500022
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Clock className="h-6 w-6 text-primary" />
                  Operational Hours
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <p className="text-slate-700 font-medium">Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p className="text-muted-foreground">Saturday: 9:00 AM - 1:00 PM</p>
                <p className="text-muted-foreground">Sunday: Closed</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
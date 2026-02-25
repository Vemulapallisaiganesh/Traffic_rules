'use client';

import { PublicHeader } from '@/components/layout/public-header';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { MessageSquare, Send } from 'lucide-react';
import { useLanguage } from '@/hooks/use-language';
import { translations } from '@/lib/i18n';

export default function FeedbackPage() {
  const { language } = useLanguage();
  const t = translations[language].feedbackPage;
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Feedback Received",
      description: t.successMessage,
    });
  };

  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <PublicHeader />
      <main className="flex-1 py-12 px-4 md:py-20">
        <div className="container mx-auto max-w-2xl">
          <Card className="border-none shadow-2xl">
            <CardHeader className="text-center">
              <div className="mx-auto bg-primary/10 p-4 rounded-full w-16 h-16 flex items-center justify-center mb-4">
                <MessageSquare className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="text-3xl font-bold">{t.title}</CardTitle>
              <CardDescription className="text-lg">
                {t.description}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-2">
                  <Label htmlFor="name">{t.nameLabel}</Label>
                  <Input id="name" placeholder="Enter your full name" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">{t.emailLabel}</Label>
                  <Input id="email" type="email" placeholder="Enter your email" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="subject">{t.subjectLabel}</Label>
                  <Input id="subject" placeholder="What is your feedback about?" required />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="message">{t.messageLabel}</Label>
                  <Textarea id="message" placeholder="Please provide detailed feedback..." className="min-h-[150px]" required />
                </div>
                <Button type="submit" className="w-full h-12 text-lg font-bold">
                  {t.submitButton}
                  <Send className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}

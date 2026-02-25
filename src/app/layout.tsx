import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { LanguageProvider } from '@/contexts/language-context';
import dynamic from 'next/dynamic';

const TrafficHelpAssistant = dynamic(() => import('@/components/ai/traffic-help-assistant'), {
  ssr: false,
});

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

export const metadata: Metadata = {
  title: 'RoadWise Compliance',
  description: 'Traffic Awareness & Compliance Enforcement Portal',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable}`} suppressHydrationWarning>
      <body className="font-body antialiased min-h-screen bg-background">
        <LanguageProvider>
          {children}
          <Toaster />
          <TrafficHelpAssistant />
        </LanguageProvider>
      </body>
    </html>
  );
}

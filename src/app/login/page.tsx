import { LoginForm } from '@/components/auth/login-form';
import { LanguageSwitcher } from '@/components/language-switcher';
import { translations } from '@/lib/i18n';
import { useLanguage } from '@/hooks/use-language';
import Link from 'next/link';
import { Shield } from 'lucide-react';


export default function LoginPage() {
  
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <header className="fixed top-0 left-0 right-0 p-4">
        <div className="container mx-auto flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-foreground">
            <Shield className="h-7 w-7 text-primary" />
            <span className="font-bold text-lg">
              RoadWise Compliance
            </span>
          </Link>
          <LanguageSwitcher />
        </div>
      </header>
      <div className="w-full max-w-md">
        <LoginForm />
      </div>
    </div>
  );
}

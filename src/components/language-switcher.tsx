'use client';

import { Check, Languages } from 'lucide-react';

import { useLanguage } from '@/hooks/use-language';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { translations } from '@/lib/i18n';
import type { Language } from '@/types';
import { cn } from '@/lib/utils';

export function LanguageSwitcher({ className }: { className?: string }) {
  const { language, setLanguage } = useLanguage();

  const languageOptions: { value: Language; label: string }[] = [
    { value: 'en', label: translations.en.language.english },
    { value: 'te', label: translations.en.language.telugu },
    { value: 'hi', label: translations.en.language.hindi },
  ];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button 
          variant="outline" 
          size="icon" 
          className={cn(
            "h-10 w-10 rounded-xl bg-white text-primary hover:bg-white/90 border-none shadow-sm transition-all active:scale-95",
            className
          )}
        >
          <Languages className="h-5 w-5" />
          <span className="sr-only">Switch language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-40 rounded-xl p-1 shadow-xl border-none bg-white">
        {languageOptions.map((option) => (
          <DropdownMenuItem
            key={option.value}
            className={cn(
              "flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium transition-colors cursor-pointer",
              language === option.value ? "bg-primary/10 text-primary" : "text-slate-600 hover:bg-slate-50"
            )}
            onClick={() => setLanguage(option.value)}
          >
            {option.label}
            {language === option.value && <Check className="h-4 w-4" />}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

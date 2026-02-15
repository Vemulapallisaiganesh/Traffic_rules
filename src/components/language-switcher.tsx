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

export function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage();

  const languageOptions: { value: Language; label: string }[] = [
    { value: 'en', label: translations.en.language.english },
    { value: 'te', label: translations.en.language.telugu },
    { value: 'hi', label: translations.en.language.hindi },
  ];

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon">
          <Languages className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Switch language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        {languageOptions.map((option) => (
          <DropdownMenuItem
            key={option.value}
            className="flex items-center justify-between"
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

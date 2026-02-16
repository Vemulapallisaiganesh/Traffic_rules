'use client';

import { useMemo } from 'react';
import { ViolationCard } from '@/components/dashboard/violation-card';
import { useLanguage } from '@/hooks/use-language';
import { translations } from '@/lib/i18n';
import { mockViolations } from '@/lib/mock-data';
import placeholderImages from '@/lib/placeholder-images.json';

export default function DashboardPage() {
  const { language } = useLanguage();
  const t = translations[language].dashboard;

  const violationsForDisplay = useMemo(() => {
    return mockViolations.map(violation => {
      if (violation.imageId && !violation.imageUrl) {
        const image = placeholderImages.placeholderImages.find(p => p.id === violation.imageId);
        if (image) {
          return {
              ...violation,
              imageUrl: image.imageUrl,
              imageHint: image.imageHint
          };
        }
      }
      return violation;
    });
  }, []);

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h1 className="text-2xl md:text-3xl font-bold font-headline tracking-tight">{t.title}</h1>
        <p className="text-muted-foreground">{t.description}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {violationsForDisplay.map((violation) => (
          <ViolationCard key={violation.id} violation={violation} />
        ))}
      </div>
    </div>
  );
}

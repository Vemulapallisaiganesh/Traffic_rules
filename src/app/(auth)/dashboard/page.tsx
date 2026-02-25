'use client';

import { useMemo } from 'react';
import { ViolationCard } from '@/components/dashboard/violation-card';
import { useLanguage } from '@/hooks/use-language';
import { translations } from '@/lib/i18n';
import { mockViolations } from '@/lib/mock-data';
import placeholderImages from '@/lib/placeholder-images.json';

export default function DashboardPage() {
  const { language } = useLanguage();
  const t = translations[language];

  const violationsForDisplay = useMemo(() => {
    return mockViolations.map(violation => {
      const localizedData = t.violationsData?.[violation.id] || { 
        type: violation.type, 
        description: violation.description 
      };

      let imageUrl = violation.imageUrl;
      let imageHint = violation.imageHint;

      if (violation.imageId && !imageUrl) {
        const image = placeholderImages.placeholderImages.find(p => p.id === violation.imageId);
        if (image) {
          imageUrl = image.imageUrl;
          imageHint = image.imageHint;
        }
      }

      return {
          ...violation,
          type: localizedData.type,
          description: localizedData.description,
          imageUrl,
          imageHint
      };
    });
  }, [language, t.violationsData]);

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <h1 className="text-2xl md:text-3xl font-bold font-headline tracking-tight">{t.dashboard.title}</h1>
        <p className="text-muted-foreground">{t.dashboard.description}</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {violationsForDisplay.map((violation, index) => (
          <ViolationCard 
            key={violation.id} 
            violation={violation} 
            priority={index < 3} // Prioritize first 3 cards for LCP
          />
        ))}
      </div>
    </div>
  );
}

'use client';

import { useMemo, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ViolationCard } from '@/components/dashboard/violation-card';
import { useLanguage } from '@/hooks/use-language';
import { translations } from '@/lib/i18n';
import { mockViolations } from '@/lib/mock-data';
import placeholderImages from '@/lib/placeholder-images.json';

export default function DashboardPage() {
  const router = useRouter();
  const { language } = useLanguage();
  const t = translations[language];

  // Optimize: Prefetch all violation routes for instant transitions
  useEffect(() => {
    mockViolations.forEach(v => {
      router.prefetch(`/dashboard/violations/${v.id}`);
    });
  }, [router]);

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
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="space-y-2">
        <h1 className="text-3xl font-extrabold font-headline tracking-tight text-slate-900">{t.dashboard.title}</h1>
        <p className="text-lg text-muted-foreground">{t.dashboard.description}</p>
      </div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {violationsForDisplay.map((violation, index) => (
          <ViolationCard 
            key={violation.id} 
            violation={violation} 
            priority={index < 3} // LCP optimization for above-the-fold content
          />
        ))}
      </div>
    </div>
  );
}

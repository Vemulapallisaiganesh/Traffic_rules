'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { useMemo, useCallback } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { translations } from '@/lib/i18n';
import type { Violation } from '@/types';
import { useLanguage } from '@/hooks/use-language';

interface ViolationCardProps {
  violation: Violation;
  priority?: boolean;
}

export function ViolationCard({ violation, priority = false }: ViolationCardProps) {
  const router = useRouter();
  const { language } = useLanguage();
  const t = translations[language];

  const progress = useMemo(() => {
    const completedModules = violation.modules.filter(
      (m) => m.isCompleted
    ).length;
    
    let completedSteps = completedModules;
    if (violation.finalAssessment.isCompleted) completedSteps++;
    if (violation.pledge.isSigned) completedSteps++;

    const totalSteps = violation.modules.length + 2;
    return (completedSteps / totalSteps) * 100;
  }, [violation]);

  // Optimize: Prefetch violation path on hover
  const handlePrefetch = useCallback(() => {
    router.prefetch(`/dashboard/violations/${violation.id}`);
  }, [router, violation.id]);
  
  return (
    <Card 
      className="flex flex-col overflow-hidden h-full shadow-sm hover:shadow-md transition-shadow duration-300 group"
      onMouseEnter={handlePrefetch}
    >
      {violation.imageUrl && (
        <div className="relative aspect-video w-full bg-muted/30 border-b overflow-hidden">
          <Image
            src={violation.imageUrl}
            alt={violation.type}
            fill
            className="object-contain p-2 transition-transform duration-500 group-hover:scale-105"
            data-ai-hint={violation.imageHint || ''}
            priority={priority}
            fetchPriority={priority ? "high" : "auto"}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}
      <CardHeader className="p-4 sm:p-6">
        <div className="flex justify-between items-start gap-4">
            <CardTitle className="text-xl leading-tight font-bold">{violation.type}</CardTitle>
            <Badge variant="secondary" className="shrink-0 font-mono text-[10px] uppercase tracking-wider">{violation.id}</Badge>
        </div>
        <CardDescription className="line-clamp-2 mt-2">{violation.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow p-4 sm:p-6 pt-0 sm:pt-0">
        <div className="space-y-3">
          <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-muted-foreground">
            <span>{t.dashboard.progress}</span>
            <span className="text-primary">{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" aria-label={`${t.dashboard.progress} ${Math.round(progress)}%`} />
        </div>
      </CardContent>
      <CardFooter className="p-4 sm:p-6 pt-0 sm:pt-0">
        <Button asChild className="w-full h-11 text-sm font-bold group">
          <Link href={`/dashboard/violations/${violation.id}`}>
            {t.dashboard.viewViolation}
            <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

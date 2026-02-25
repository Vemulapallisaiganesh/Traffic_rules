'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, CheckCircle, Clock, Hourglass } from 'lucide-react';
import { useMemo } from 'react';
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

const statusConfig = {
  pending: {
    icon: Clock,
    color: 'bg-yellow-500',
    labelKey: 'pending',
  },
  'in-progress': {
    icon: Hourglass,
    color: 'bg-blue-500',
    labelKey: 'inProgress',
  },
  completed: {
    icon: CheckCircle,
    color: 'bg-green-500',
    labelKey: 'completed',
  },
};

export function ViolationCard({ violation, priority = false }: ViolationCardProps) {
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
  
  return (
    <Card className="flex flex-col overflow-hidden h-full">
      {violation.imageUrl && (
        <div className="relative aspect-video w-full bg-muted/30 border-b overflow-hidden">
          <Image
            src={violation.imageUrl}
            alt={violation.type}
            fill
            className="object-contain p-2"
            data-ai-hint={violation.imageHint || ''}
            priority={priority}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>
      )}
      <CardHeader className="p-4 sm:p-6">
        <div className="flex justify-between items-start gap-4">
            <CardTitle className="text-xl leading-tight">{violation.type}</CardTitle>
            <Badge variant="outline" className="shrink-0">{violation.id}</Badge>
        </div>
        <CardDescription className="line-clamp-2">{violation.description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow p-4 sm:p-6 pt-0 sm:pt-0">
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{t.dashboard.progress}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} aria-label={`${t.dashboard.progress} ${Math.round(progress)}%`} />
        </div>
      </CardContent>
      <CardFooter className="p-4 sm:p-6 pt-0 sm:pt-0">
        <Button asChild className="w-full">
          <Link href={`/dashboard/violations/${violation.id}`}>
            {t.dashboard.viewViolation}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

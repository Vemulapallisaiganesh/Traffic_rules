'use client';

import Link from 'next/link';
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

export function ViolationCard({ violation }: ViolationCardProps) {
  const { language } = useLanguage();
  const t = translations[language];

  const { progress, statusDetails } = useMemo(() => {
    const completedModules = violation.modules.filter(
      (m) => m.isCompleted
    ).length;
    
    let completedSteps = completedModules;
    if (violation.finalAssessment.isCompleted) completedSteps++;
    if (violation.pledge.isSigned) completedSteps++;

    const totalSteps = violation.modules.length + 2; // modules + assessment + pledge
    const progressValue = (completedSteps / totalSteps) * 100;
    
    let currentStatus: Violation['status'] = 'pending';
    if (progressValue === 100) {
      currentStatus = 'completed';
    } else if (progressValue > 0) {
      currentStatus = 'in-progress';
    }

    return {
      progress: progressValue,
      statusDetails: statusConfig[currentStatus],
    };
  }, [violation]);
  
  const Icon = statusDetails.icon;

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <div className="flex justify-between items-start">
          <CardTitle className="text-xl">{violation.type}</CardTitle>
          <Badge variant={violation.status === 'completed' ? 'default' : 'secondary'} className={cn(
             statusDetails.color,
             'text-white'
          )}>
            <Icon className="mr-2 h-4 w-4" />
            {t.dashboard.status[statusDetails.labelKey as keyof typeof t.dashboard.status]}
          </Badge>
        </div>
        <CardDescription>Violation Date: {violation.date}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <div className="space-y-2">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>{t.dashboard.progress}</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} aria-label={`${t.dashboard.progress} ${Math.round(progress)}%`} />
        </div>
      </CardContent>
      <CardFooter>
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

function cn(...inputs: (string | undefined | null | false)[]): string {
    return inputs.filter(Boolean).join(' ');
}

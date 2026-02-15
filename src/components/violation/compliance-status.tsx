'use client';

import { Check, Lock, Pen, Car, Award, BookOpen } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { useLanguage } from '@/hooks/use-language';
import { translations } from '@/lib/i18n';
import type { Violation } from '@/types';
import { Progress } from '@/components/ui/progress';

interface ComplianceStatusProps {
  violation: Violation;
  compliancePercentage: number;
}

export function ComplianceStatus({ violation, compliancePercentage }: ComplianceStatusProps) {
  const { language } = useLanguage();
  const t = translations[language].violation;

  const areAllModulesCompleted = violation.modules.every(m => m.isCompleted);
  const isAssessmentCompleted = violation.finalAssessment.isCompleted;
  const isPledgeSigned = violation.pledge.isSigned;
  const isFullyCompleted = areAllModulesCompleted && isAssessmentCompleted && isPledgeSigned;


  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.complianceStatus}</CardTitle>
        <CardDescription>
          Complete all requirements to unlock options.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Overall Progress</span>
            <span>{Math.round(compliancePercentage)}%</span>
          </div>
          <Progress value={compliancePercentage} />
        </div>
        <Separator />
        <ul className="space-y-3 text-sm">
          <li className="flex items-center gap-3">
            <BookOpen
              className={`h-5 w-5 ${
                areAllModulesCompleted ? 'text-green-500' : 'text-muted-foreground'
              }`}
            />
            <span>{t.learningModules}</span>
             {areAllModulesCompleted && <Check className="h-5 w-5 ml-auto text-green-500" />}
          </li>
          <li className="flex items-center gap-3">
            <Award
              className={`h-5 w-5 ${
                isAssessmentCompleted ? 'text-green-500' : 'text-muted-foreground'
              }`}
            />
            <span>{t.finalAssessment}</span>
            {isAssessmentCompleted && <Check className="h-5 w-5 ml-auto text-green-500" />}
          </li>
          <li className="flex items-center gap-3">
            <Pen
              className={`h-5 w-5 ${
                isPledgeSigned ? 'text-green-500' : 'text-muted-foreground'
              }`}
            />
            <span>{t.digitalPledge}</span>
            {isPledgeSigned && <Check className="h-5 w-5 ml-auto text-green-500" />}
          </li>
        </ul>
        <Separator />
        <div className="space-y-3">
          <Button className="w-full" disabled={!isFullyCompleted}>
            {isFullyCompleted ? (
              t.payFine
            ) : (
              <>
                <Lock className="mr-2 h-4 w-4" />
                {t.payFine} ({t.locked})
              </>
            )}
          </Button>
          <Button variant="secondary" className="w-full" disabled={!isFullyCompleted}>
            {isFullyCompleted ? (
              <>
                <Car className="mr-2 h-4 w-4" />
                {t.retrieveVehicle}
              </>
            ) : (
              <>
                <Lock className="mr-2 h-4 w-4" />
                {t.retrieveVehicle} ({t.locked})
              </>
            )}
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

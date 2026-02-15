'use client';

import { Check, Lock, Pen, Car } from 'lucide-react';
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

interface ComplianceStatusProps {
  violation: Violation;
}

export function ComplianceStatus({ violation }: ComplianceStatusProps) {
  const { language } = useLanguage();
  const t = translations[language].violation;

  const isCompleted = violation.status === 'completed';

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.complianceStatus}</CardTitle>
        <CardDescription>
          Complete all requirements to unlock options.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <ul className="space-y-3 text-sm">
          <li className="flex items-center gap-3">
            <Check
              className={`h-5 w-5 ${
                isCompleted ? 'text-green-500' : 'text-muted-foreground'
              }`}
            />
            <span>{t.learningModules}</span>
          </li>
          <li className="flex items-center gap-3">
            <Check
              className={`h-5 w-5 ${
                isCompleted ? 'text-green-500' : 'text-muted-foreground'
              }`}
            />
            <span>{t.finalAssessment}</span>
          </li>
          <li className="flex items-center gap-3">
            <Pen
              className={`h-5 w-5 ${
                isCompleted ? 'text-green-500' : 'text-muted-foreground'
              }`}
            />
            <span>{t.digitalPledge}</span>
          </li>
        </ul>
        <Separator />
        <div className="space-y-3">
          <Button className="w-full" disabled={!isCompleted}>
            {isCompleted ? (
              t.payFine
            ) : (
              <>
                <Lock className="mr-2 h-4 w-4" />
                {t.payFine} ({t.locked})
              </>
            )}
          </Button>
          <Button variant="secondary" className="w-full" disabled={!isCompleted}>
            {isCompleted ? (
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

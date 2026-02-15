'use client';

import { notFound } from 'next/navigation';
import { ArrowLeft, BookOpen, Edit, Award } from 'lucide-react';
import Link from 'next/link';
import { useMemo, useState, useEffect } from 'react';

import { mockViolations } from '@/lib/mock-data';
import { ModuleAccordion } from '@/components/violation/module-accordion';
import { ComplianceStatus } from '@/components/violation/compliance-status';
import { Button } from '@/components/ui/button';
import type { Violation, Module } from '@/types';
import { translations } from '@/lib/i18n';
import { FinalAssessment } from '@/components/violation/final-assessment';
import { DigitalPledge } from '@/components/violation/digital-pledge';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/hooks/use-language';

interface ViolationPageProps {
  params: {
    id: string;
  };
}

export default function ViolationPage({ params }: ViolationPageProps) {
  const { id } = params;
  const [violation, setViolation] = useState<Violation | undefined>(undefined);
  const { language } = useLanguage();
  const t = translations[language].violation;

  useEffect(() => {
    const foundViolation = mockViolations.find((v) => v.id === id);
    if (foundViolation) {
      // Create a deep copy to prevent modifying the mock data directly
      setViolation(JSON.parse(JSON.stringify(foundViolation)));
    }
  }, [id]);

  const {
    compliancePercentage,
    areAllModulesCompleted,
  } = useMemo(() => {
    if (!violation) return { compliancePercentage: 0, areAllModulesCompleted: false };
    
    const completedModules = violation.modules.filter(m => m.isCompleted).length;
    let completedSteps = completedModules;
    if (violation.finalAssessment.isCompleted) completedSteps++;
    if (violation.pledge.isSigned) completedSteps++;
    
    // Total steps: 4 modules + 1 final assessment + 1 digital pledge
    const totalSteps = violation.modules.length + 2; 
    const percentage = (completedSteps / totalSteps) * 100;
    
    return {
      compliancePercentage: percentage,
      areAllModulesCompleted: completedModules === violation.modules.length,
    };
  }, [violation]);

  if (violation === undefined) {
    // Still loading or not found yet. Can show a loader here.
    // For now, returning null for simplicity, but a skeleton loader would be better.
    // if not found after timeout, then call notFound()
    return null;
  }

  if (!violation) {
    notFound();
  }

  const handleModuleUpdate = (updatedModules: Module[]) => {
    setViolation(prev => prev ? { ...prev, modules: updatedModules } : undefined);
  };
  
  const handleAssessmentComplete = () => {
    setViolation(prev => prev ? { ...prev, finalAssessment: { isCompleted: true } } : undefined);
  };

  const handlePledgeSign = () => {
    setViolation(prev => prev ? { ...prev, pledge: { isSigned: true }, status: 'completed' } : undefined);
  };


  return (
    <div className="space-y-6">
       <div className="flex items-center gap-4">
        <Button variant="outline" size="icon" asChild>
          <Link href="/dashboard">
            <ArrowLeft className="h-4 w-4" />
            <span className="sr-only">Back to Dashboard</span>
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-headline tracking-tight">
            {violation.type}
          </h1>
          <p className="text-muted-foreground">
            {violation.description}
          </p>
        </div>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Compliance Progress</CardTitle>
        </CardHeader>
        <CardContent>
           <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Overall Progress</span>
            <span>{Math.round(compliancePercentage)}%</span>
          </div>
          <Progress value={compliancePercentage} />
        </CardContent>
      </Card>


      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><BookOpen/>{t.learningModules}</CardTitle>
            </CardHeader>
            <CardContent>
              <ModuleAccordion modules={violation.modules} onModuleUpdate={handleModuleUpdate} />
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Award/>{t.finalAssessment}</CardTitle>
            </CardHeader>
            <CardContent>
              <FinalAssessment
                isCompleted={violation.finalAssessment.isCompleted}
                isLocked={!areAllModulesCompleted}
                onComplete={handleAssessmentComplete}
              />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2"><Edit/>{t.digitalPledge}</CardTitle>
            </CardHeader>
            <CardContent>
              <DigitalPledge
                violationType={violation.type}
                isSigned={violation.pledge.isSigned}
                isLocked={!violation.finalAssessment.isCompleted}
                onSign={handlePledgeSign}
              />
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-1">
          <div className="sticky top-20">
            <ComplianceStatus violation={violation} />
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { notFound, useParams } from 'next/navigation';
import { ArrowLeft, BookOpen, Edit, Award } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { useMemo, useState, useEffect, useCallback } from 'react';

import { mockViolations } from '@/lib/mock-data';
import { ModuleAccordion } from '@/components/violation/module-accordion';
import { ComplianceStatus } from '@/components/violation/compliance-status';
import { Button } from '@/components/ui/button';
import type { Violation, Module } from '@/types';
import { translations } from '@/lib/i18n';
import { FinalAssessment } from '@/components/violation/final-assessment';
import { DigitalPledge } from '@/components/violation/digital-pledge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useLanguage } from '@/hooks/use-language';
import placeholderImages from '@/lib/placeholder-images.json';

export default function ViolationPage() {
  const params = useParams();
  const id = params.id as string;
  const [violation, setViolation] = useState<Violation | null | undefined>(undefined);
  const { language } = useLanguage();
  const t = translations[language];

  useEffect(() => {
    const foundViolation = mockViolations.find((v) => v.id === id);
    if (foundViolation) {
      const localizedData = t.violationsData?.[foundViolation.id] || { 
        type: foundViolation.type, 
        description: foundViolation.description 
      };

      const imageRef = placeholderImages.placeholderImages.find(p => p.id === foundViolation.imageId);
      const enhancedViolation = {
          ...foundViolation,
          type: localizedData.type,
          description: localizedData.description,
          imageUrl: imageRef?.imageUrl || foundViolation.imageUrl,
          imageHint: imageRef?.imageHint || foundViolation.imageHint
      };
      setViolation(enhancedViolation);
    } else {
      setViolation(null);
    }
  }, [id, language, t.violationsData]);
  
  const handleModuleUpdate = useCallback((updatedModules: Module[]) => {
    setViolation(prev => (prev ? { ...prev, modules: updatedModules } : null));
  }, []);
  
  const handleAssessmentComplete = useCallback(() => {
    setViolation(prev => (prev ? { ...prev, finalAssessment: { isCompleted: true } } : null));
  }, []);

  const handlePledgeSign = useCallback(() => {
    setViolation(prev => (prev ? { ...prev, pledge: { isSigned: true }, status: 'completed' } : null));
  }, []);

  const {
    compliancePercentage,
    areAllModulesCompleted,
  } = useMemo(() => {
    if (!violation) return { compliancePercentage: 0, areAllModulesCompleted: false };
    
    const completedModules = violation.modules.filter(m => m.isCompleted).length;
    let completedSteps = completedModules;
    if (violation.finalAssessment.isCompleted) completedSteps++;
    if (violation.pledge.isSigned) completedSteps++;
    
    const totalSteps = violation.modules.length + 2; 
    const percentage = (completedSteps / totalSteps) * 100;
    
    return {
      compliancePercentage: percentage,
      areAllModulesCompleted: completedModules === violation.modules.length,
    };
  }, [violation]);

  if (violation === undefined) {
    return null;
  }

  if (violation === null) {
    notFound();
  }

  return (
    <div className="space-y-6">
       <div className="flex flex-col md:flex-row md:items-center gap-6">
        <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" asChild>
              <Link href="/dashboard">
                <ArrowLeft className="h-4 w-4" />
                <span className="sr-only">Back to All Violations</span>
              </Link>
            </Button>
            {violation.imageUrl && (
                <div className="relative h-20 w-20 rounded-lg overflow-hidden border bg-muted/30 shrink-0 aspect-square">
                    <Image 
                        src={violation.imageUrl} 
                        alt={violation.type} 
                        fill 
                        className="object-contain p-1"
                        sizes="80px"
                        priority
                        fetchPriority="high"
                    />
                </div>
            )}
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold font-headline tracking-tight">
            {violation.type}
          </h1>
          <p className="text-muted-foreground">
            {violation.description}
          </p>
        </div>
      </div>
      
      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2 space-y-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><BookOpen className="h-5 w-5"/>{t.violation.learningModules}</CardTitle>
            </CardHeader>
            <CardContent>
              <ModuleAccordion 
                modules={violation.modules} 
                violationType={violation.type}
                onModuleUpdate={handleModuleUpdate} 
              />
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Award className="h-5 w-5"/>{t.violation.finalAssessment}</CardTitle>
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
                <CardTitle className="flex items-center gap-2"><Edit className="h-5 w-5"/>{t.violation.digitalPledge}</CardTitle>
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
            <ComplianceStatus violation={violation} compliancePercentage={compliancePercentage} />
          </div>
        </div>
      </div>
    </div>
  );
}

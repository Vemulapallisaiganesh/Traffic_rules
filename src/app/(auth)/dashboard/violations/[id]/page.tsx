'use client';

import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import Link from 'next/link';

import { mockViolations } from '@/lib/mock-data';
import { ModuleAccordion } from '@/components/violation/module-accordion';
import { ComplianceStatus } from '@/components/violation/compliance-status';
import { Button } from '@/components/ui/button';

interface ViolationPageProps {
  params: {
    id: string;
  };
}

export default function ViolationPage({ params }: ViolationPageProps) {
  const violation = mockViolations.find((v) => v.id === params.id);

  if (!violation) {
    notFound();
  }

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
            Violation Date: {violation.date}
          </p>
        </div>
      </div>

      <div className="grid gap-8 md:grid-cols-3">
        <div className="md:col-span-2">
            <h2 className="text-xl font-semibold mb-4">Learning Modules</h2>
            <ModuleAccordion modules={violation.modules} />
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

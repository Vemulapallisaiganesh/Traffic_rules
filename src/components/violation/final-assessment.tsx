'use client';

import { Award, Check, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/hooks/use-language";
import { translations } from "@/lib/i18n";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

interface FinalAssessmentProps {
    isCompleted: boolean;
    isLocked: boolean;
    onComplete: () => void;
}

export function FinalAssessment({ isCompleted, isLocked, onComplete }: FinalAssessmentProps) {
    const { language } = useLanguage();
    const t = translations[language].violation;

    if (isCompleted) {
        return (
            <Alert variant="default" className="border-green-500 bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                <Check className="h-4 w-4 !text-green-500" />
                <AlertTitle>Assessment Passed</AlertTitle>
                <AlertDescription>
                    You have successfully completed the final assessment for this violation.
                </AlertDescription>
            </Alert>
        )
    }

    return (
        <div className="space-y-4">
            <p className="text-muted-foreground">
                Once all learning modules are completed, you can take the final assessment. This comprehensive test covers all topics from the modules.
            </p>
            <Button onClick={onComplete} disabled={isLocked} className="w-full sm:w-auto">
                {isLocked ? (
                    <>
                        <Lock className="mr-2 h-4 w-4" />
                        {t.assessmentLocked}
                    </>
                ) : (
                   <>
                     <Award className="mr-2 h-4 w-4" />
                     {t.takeAssessment}
                   </>
                )}
            </Button>
             {isLocked && (
              <p className="text-sm text-muted-foreground">Complete all learning modules to unlock.</p>
            )}
        </div>
    )
}

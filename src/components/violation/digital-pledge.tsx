'use client';

import { useState } from "react";
import { Edit, Check, Lock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { useLanguage } from "@/hooks/use-language";
import { translations } from "@/lib/i18n";
import { Alert, AlertDescription, AlertTitle } from "../ui/alert";

interface DigitalPledgeProps {
    violationType: string;
    isSigned: boolean;
    isLocked: boolean;
    onSign: () => void;
}

export function DigitalPledge({ violationType, isSigned, isLocked, onSign }: DigitalPledgeProps) {
    const { language } = useLanguage();
    const t = translations[language].violation;
    const [agreed, setAgreed] = useState(false);

    if (isSigned) {
        return (
             <Alert variant="default" className="border-green-500 bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                <Check className="h-4 w-4 !text-green-500" />
                <AlertTitle>Pledge Signed</AlertTitle>
                <AlertDescription>
                    You have successfully signed the digital road safety pledge.
                </AlertDescription>
            </Alert>
        )
    }
    
    const pledgeText = t.pledgeText.replace('{violationType}', violationType);

    return (
        <div className="space-y-4">
            <div className="p-4 border rounded-md bg-secondary/50 space-y-2">
                <p className="font-medium">Road Safety Pledge</p>
                <p className="text-sm text-muted-foreground italic">
                   {pledgeText}
                </p>
            </div>
            <div className="flex items-center space-x-2">
                <Checkbox id="terms" checked={agreed} onCheckedChange={(checked) => setAgreed(!!checked)} disabled={isLocked} />
                <Label htmlFor="terms" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                    {t.iAgree}
                </Label>
            </div>
             <Button onClick={onSign} disabled={isLocked || !agreed} className="w-full sm:w-auto">
                {isLocked ? (
                    <>
                        <Lock className="mr-2 h-4 w-4" />
                        {t.pledgeLocked}
                    </>
                ) : (
                   <>
                     <Edit className="mr-2 h-4 w-4" />
                     {t.signPledge}
                   </>
                )}
            </Button>
            {isLocked && (
              <p className="text-sm text-muted-foreground">Complete the final assessment to unlock.</p>
            )}
        </div>
    )
}

'use client';

import { useState } from 'react';
import { CheckCircle, Lock, PlayCircle } from 'lucide-react';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import type { Module } from '@/types';
import { VideoPlayer } from './video-player';
import { useLanguage } from '@/hooks/use-language';
import { translations } from '@/lib/i18n';

interface ModuleAccordionProps {
  modules: Module[];
}

export function ModuleAccordion({ modules: initialModules }: ModuleAccordionProps) {
  const { language } = useLanguage();
  const t = translations[language].violation;
  const [modules, setModules] = useState(initialModules);
  const [videoCompleted, setVideoCompleted] = useState<Record<string, boolean>>(
    initialModules.reduce((acc, module) => {
      acc[module.id] = module.isCompleted;
      return acc;
    }, {} as Record<string, boolean>)
  );

  const handleVideoComplete = (moduleId: string) => {
    setVideoCompleted((prev) => ({ ...prev, [moduleId]: true }));
  };

  const handleQuizComplete = (moduleId: string) => {
    setModules((prevModules) =>
      prevModules.map((m) =>
        m.id === moduleId ? { ...m, isCompleted: true } : m
      )
    );
  };

  const getModuleStatusIcon = (module: Module) => {
    if (module.isCompleted) {
      return <CheckCircle className="h-5 w-5 text-green-500" />;
    }
    if (videoCompleted[module.id]) {
      return <PlayCircle className="h-5 w-5 text-blue-500" />;
    }
    return <Lock className="h-5 w-5 text-muted-foreground" />;
  };

  return (
    <Accordion type="single" collapsible className="w-full" defaultValue={modules[0]?.id}>
      {modules.map((module) => (
        <AccordionItem value={module.id} key={module.id}>
          <AccordionTrigger className="text-lg font-semibold hover:no-underline">
            <div className="flex items-center gap-3">
              {getModuleStatusIcon(module)}
              <span>{module.title}</span>
            </div>
          </AccordionTrigger>
          <AccordionContent className="space-y-4 pt-2">
            <p className="text-muted-foreground">{module.content}</p>
            <VideoPlayer
              videoUrl={module.videoUrl}
              onVideoComplete={() => handleVideoComplete(module.id)}
            />
            <Button
              onClick={() => handleQuizComplete(module.id)}
              disabled={!videoCompleted[module.id] || module.isCompleted}
              className="w-full sm:w-auto"
            >
              {module.isCompleted ? (
                <>
                  <CheckCircle className="mr-2 h-4 w-4" />
                  {t.completed}
                </>
              ) : (
                t.takeQuiz
              )}
            </Button>
            {!videoCompleted[module.id] && (
              <p className="text-sm text-muted-foreground flex items-center gap-2">
                <Lock className="h-4 w-4" />
                {t.quizLocked}
              </p>
            )}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}

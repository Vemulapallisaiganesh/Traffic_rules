'use client';

import { useState, useCallback } from 'react';
import { CheckCircle, Lock } from 'lucide-react';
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
import { QuizModal } from './quiz-modal';

interface ModuleAccordionProps {
  modules: Module[];
  onModuleUpdate: (modules: Module[]) => void;
}

export function ModuleAccordion({ modules, onModuleUpdate }: ModuleAccordionProps) {
  const { language } = useLanguage();
  const t = translations[language].violation;
  
  const [videoCompleted, setVideoCompleted] = useState<Record<string, boolean>>(
    modules.reduce((acc, module) => {
      acc[module.id] = module.isCompleted;
      return acc;
    }, {} as Record<string, boolean>)
  );

  const [activeQuizModule, setActiveQuizModule] = useState<Module | null>(null);

  const handleVideoComplete = useCallback((moduleId: string) => {
    setVideoCompleted((prev) => ({ ...prev, [moduleId]: true }));
  }, []);

  const handleQuizPass = useCallback(() => {
    if (!activeQuizModule) return;

    const updatedModules = modules.map((m) =>
      m.id === activeQuizModule.id ? { ...m, isCompleted: true, quiz: { ...m.quiz, isCompleted: true} } : m
    );
    onModuleUpdate(updatedModules);
    setActiveQuizModule(null); // Close modal on pass
  }, [activeQuizModule, modules, onModuleUpdate]);

  const isModuleLocked = (module: Module, index: number) => {
    if (index === 0) return false; // First module is never locked
    return !modules[index - 1].isCompleted; // Locked if previous module is not complete
  }

  return (
    <>
      <Accordion type="single" collapsible className="w-full" defaultValue={modules.find(m => !m.isCompleted)?.id}>
        {modules.map((module, index) => {
          const locked = isModuleLocked(module, index);
          return (
              <AccordionItem value={module.id} key={module.id} disabled={locked}>
              <AccordionTrigger className="text-lg font-semibold hover:no-underline disabled:cursor-not-allowed disabled:opacity-70">
                  <div className="flex items-center gap-3 text-left">
                  {locked ? (
                      <Lock className="h-5 w-5 text-muted-foreground flex-shrink-0" />
                  ) : (
                      <CheckCircle className={`h-5 w-5 flex-shrink-0 ${module.isCompleted ? 'text-green-500' : 'text-muted-foreground'}`} />
                  )}
                  <span>{module.title}</span>
                  </div>
              </AccordionTrigger>
              <AccordionContent className="space-y-4 pt-2">
                  <p className="text-muted-foreground">{module.content}</p>
                  <VideoPlayer
                    videoUrl={module.videoUrl}
                    moduleId={module.id}
                    onVideoComplete={handleVideoComplete}
                  />
                  <Button
                  onClick={() => setActiveQuizModule(module)}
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
                  {!videoCompleted[module.id] && !module.isCompleted && (
                  <p className="text-sm text-muted-foreground flex items-center gap-2">
                      <Lock className="h-4 w-4" />
                      {t.quizLocked}
                  </p>
                  )}
              </AccordionContent>
              </AccordionItem>
          )
        })}
      </Accordion>

      {activeQuizModule && (
        <QuizModal
          module={activeQuizModule}
          onClose={() => setActiveQuizModule(null)}
          onQuizPass={handleQuizPass}
        />
      )}
    </>
  );
}

'use client';

import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import type { Module } from '@/types';
import { CheckCircle, XCircle, RotateCw, Loader2 } from 'lucide-react';
import { Progress } from '../ui/progress';
import { generateQuiz } from '@/ai/flows/quiz-generator-flow';
import { useLanguage } from '@/hooks/use-language';

interface QuizModalProps {
  module: Module;
  violationType: string;
  onClose: () => void;
  onQuizPass: () => void;
}

export function QuizModal({ module, violationType, onClose, onQuizPass }: QuizModalProps) {
  const { language } = useLanguage();
  const [questions, setQuestions] = useState<any[]>([]);
  const [isGenerating, setIsGenerating] = useState(true);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [isPassed, setIsPassed] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadQuiz() {
      setIsGenerating(true);
      setError(null);
      try {
        const langMap = { en: 'English', te: 'Telugu', hi: 'Hindi' } as const;
        const result = await generateQuiz({
          violationType,
          moduleTitle: module.title,
          language: langMap[language as keyof typeof langMap] || 'English',
        });
        setQuestions(result.questions);
      } catch (err) {
        console.error('Failed to generate quiz:', err);
        setError('Failed to generate AI quiz questions. Please try again.');
        if (module.quiz?.questions?.length > 0) {
          setQuestions(module.quiz.questions);
          setError(null);
        }
      } finally {
        setIsGenerating(false);
      }
    }
    loadQuiz();
  }, [module.title, violationType, language, module.quiz?.questions]);

  // Security restrictions: Disable keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const forbiddenKeys = ['c', 'v', 'x', 'a', 'u'];
      const isCmdOrCtrl = e.ctrlKey || e.metaKey;
      
      if (isCmdOrCtrl && forbiddenKeys.includes(e.key.toLowerCase())) {
        e.preventDefault();
      }
      
      if (
        e.key === 'F12' || 
        (isCmdOrCtrl && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C'))
      ) {
        e.preventDefault();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleSecurityEvent = (e: React.SyntheticEvent) => {
    e.preventDefault();
  };

  const currentQuestion = questions[currentQuestionIndex];

  const handleAnswerSelect = (value: string) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [currentQuestionIndex]: value,
    }));
  };

  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      handleSubmit();
    }
  };
  
  const handleBack = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1);
    }
  };

  const handleSubmit = () => {
    let correctCount = 0;
    questions.forEach((q, index) => {
        if (selectedAnswers[index] === q.correctAnswer) {
            correctCount++;
        }
    });
    const passed = correctCount === questions.length;
    setIsPassed(passed);
    setShowResults(true);
  };
  
  const handleRetry = () => {
      setCurrentQuestionIndex(0);
      setSelectedAnswers({});
      setShowResults(false);
      setIsPassed(false);
  }

  const progressPercentage = questions.length > 0 ? ((currentQuestionIndex + 1) / questions.length) * 100 : 0;

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent 
        className="sm:max-w-md select-none"
        onContextMenu={handleSecurityEvent}
        onCopy={handleSecurityEvent}
        onCut={handleSecurityEvent}
        onPaste={handleSecurityEvent}
      >
        <DialogHeader>
          <DialogTitle>Quiz: {module.title}</DialogTitle>
           {!showResults && !isGenerating && (
            <DialogDescription>
              Complete all questions to pass the module.
            </DialogDescription>
           )}
        </DialogHeader>

        {isGenerating ? (
          <div className="flex flex-col items-center justify-center py-12 space-y-4">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="text-sm text-muted-foreground animate-pulse">Generating personalized AI quiz questions...</p>
          </div>
        ) : error ? (
          <div className="py-8 text-center space-y-4">
            <XCircle className="h-12 w-12 text-destructive mx-auto" />
            <p className="text-destructive font-medium">{error}</p>
            <Button onClick={() => window.location.reload()}>Retry</Button>
          </div>
        ) : !showResults ? (
            <div className="space-y-4 py-4">
                <div className='space-y-2'>
                    <Progress value={progressPercentage} />
                    <p className="text-sm text-muted-foreground">{`Question ${currentQuestionIndex + 1} of ${questions.length}`}</p>
                </div>
                <p className="font-semibold">{currentQuestion?.question}</p>
                <RadioGroup
                    value={selectedAnswers[currentQuestionIndex]}
                    onValueChange={handleAnswerSelect}
                >
                    {currentQuestion?.options.map((option: string) => (
                    <div key={option} className="flex items-center space-x-2 rounded-lg border p-3 hover:bg-secondary/50 transition-colors cursor-pointer">
                        <RadioGroupItem value={option} id={`${module.id}-${option}`} />
                        <Label htmlFor={`${module.id}-${option}`} className="flex-1 cursor-pointer">{option}</Label>
                    </div>
                    ))}
                </RadioGroup>
            </div>
        ) : (
            <div className="space-y-4 py-4">
               {isPassed ? (
                 <Alert variant="default" className="border-green-500 bg-green-50 text-green-700 dark:bg-green-900/20 dark:text-green-400">
                    <CheckCircle className="h-4 w-4 !text-green-500" />
                    <AlertTitle>Quiz Passed!</AlertTitle>
                    <AlertDescription>
                        You have successfully completed the AI-generated quiz for this module.
                    </AlertDescription>
                </Alert>
               ) : (
                <Alert variant="destructive">
                    <XCircle className="h-4 w-4" />
                    <AlertTitle>Quiz Failed</AlertTitle>
                    <AlertDescription>
                        You did not answer all questions correctly. Please try again.
                    </AlertDescription>
                </Alert>
               )}
            </div>
        )}

        <DialogFooter>
          {!isGenerating && !error && !showResults ? (
             <div className="flex w-full justify-between gap-4">
                <Button variant="outline" onClick={handleBack} disabled={currentQuestionIndex === 0} className="flex-1">
                    Back
                </Button>
                <Button 
                  onClick={handleNext}
                  disabled={!selectedAnswers[currentQuestionIndex]}
                  className="flex-1"
                >
                  {currentQuestionIndex < questions.length - 1 ? "Next" : "Submit Quiz"}
                </Button>
            </div>
          ) : !isGenerating && !error && showResults ? (
            <div className="w-full space-y-2">
                {isPassed ? (
                    <Button onClick={onQuizPass} className="w-full">
                        Mark Module as Complete
                    </Button>
                ) : (
                    <Button onClick={handleRetry} className="w-full">
                        <RotateCw className="mr-2 h-4 w-4"/>
                        Retry Quiz
                    </Button>
                )}
            </div>
          ) : null}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

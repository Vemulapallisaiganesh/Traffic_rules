'use client';

import { useState } from 'react';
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
import { CheckCircle, XCircle, RotateCw } from 'lucide-react';
import { Progress } from '../ui/progress';

interface QuizModalProps {
  module: Module;
  onClose: () => void;
  onQuizPass: () => void;
}

export function QuizModal({ module, onClose, onQuizPass }: QuizModalProps) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [showResults, setShowResults] = useState(false);
  const [isPassed, setIsPassed] = useState(false);

  const questions = module.quiz.questions;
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
      // At the last question, so handle submission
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
    // For this implementation, we require 100% to pass.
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

  const progressPercentage = ((currentQuestionIndex + 1) / questions.length) * 100;

  return (
    <Dialog open onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Quiz: {module.title}</DialogTitle>
           {!showResults && <DialogDescription>
            Complete all questions to pass the module.
          </DialogDescription>}
        </DialogHeader>

        {!showResults ? (
            <div className="space-y-4 py-4">
                <div className='space-y-2'>
                    <Progress value={progressPercentage} />
                    <p className="text-sm text-muted-foreground">{`Question ${currentQuestionIndex + 1} of ${questions.length}`}</p>
                </div>
                <p className="font-semibold">{currentQuestion.question}</p>
                <RadioGroup
                    value={selectedAnswers[currentQuestionIndex]}
                    onValueChange={handleAnswerSelect}
                >
                    {currentQuestion.options.map((option) => (
                    <div key={option} className="flex items-center space-x-2">
                        <RadioGroupItem value={option} id={`${module.id}-${option}`} />
                        <Label htmlFor={`${module.id}-${option}`}>{option}</Label>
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
                        You have successfully completed the quiz for this module.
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
          {!showResults ? (
             <div className="flex w-full justify-between">
                <Button variant="outline" onClick={handleBack} disabled={currentQuestionIndex === 0}>
                    Back
                </Button>
                <Button 
                  onClick={handleNext}
                  disabled={!selectedAnswers[currentQuestionIndex]}
                >
                  {currentQuestionIndex < questions.length - 1 ? "Next" : "Submit Quiz"}
                </Button>
            </div>
          ) : (
            <>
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
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

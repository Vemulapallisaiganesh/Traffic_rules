'use server';
/**
 * @fileOverview A Genkit flow that generates relevant traffic safety quiz questions focusing on Indian laws.
 *
 * - generateQuiz - A function that generates a quiz based on violation type and module.
 * - QuizGeneratorInput - The input type for the generator.
 * - QuizGeneratorOutput - The return type for the generator.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const QuizQuestionSchema = z.object({
  question: z.string().describe('The question text.'),
  options: z.array(z.string()).length(4).describe('Exactly four possible answers.'),
  correctAnswer: z.string().describe('The correct answer (must be one of the four options).'),
});

const QuizGeneratorInputSchema = z.object({
  violationType: z.string().describe('The type of traffic violation.'),
  moduleTitle: z.string().describe('The title of the learning module.'),
  language: z.enum(['English', 'Telugu', 'Hindi']).describe('The language for the quiz.'),
});
export type QuizGeneratorInput = z.infer<typeof QuizGeneratorInputSchema>;

const QuizGeneratorOutputSchema = z.object({
  questions: z.array(QuizQuestionSchema).describe('A list of 3 generated quiz questions.'),
});
export type QuizGeneratorOutput = z.infer<typeof QuizGeneratorOutputSchema>;

export async function generateQuiz(input: QuizGeneratorInput): Promise<QuizGeneratorOutput> {
  return generateQuizFlow(input);
}

const quizPrompt = ai.definePrompt({
  name: 'quizPrompt',
  input: {schema: QuizGeneratorInputSchema},
  output: {schema: QuizGeneratorOutputSchema},
  prompt: `You are an expert in Indian traffic laws (The Motor Vehicles Act, 1988 and its amendments) and safety education. Create a certification quiz for a driver who committed a traffic violation in India.

Violation: {{{violationType}}}
Module: {{{moduleTitle}}}
Language: {{{language}}}

Generate 3 high-quality multiple-choice questions that test the driver's understanding of Indian road safety and legal compliance for this specific module. 
The questions must strictly adhere to Indian traffic rules, specific penalties under the Motor Vehicles Act, and behavioral expectations for Indian roads.
Respond in {{{language}}}.`,
});

const generateQuizFlow = ai.defineFlow(
  {
    name: 'generateQuizFlow',
    inputSchema: QuizGeneratorInputSchema,
    outputSchema: QuizGeneratorOutputSchema,
  },
  async (input) => {
    const {output} = await quizPrompt(input);
    return output!;
  }
);

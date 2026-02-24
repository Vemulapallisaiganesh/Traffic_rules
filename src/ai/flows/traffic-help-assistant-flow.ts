'use server';
/**
 * @fileOverview An AI-powered Traffic Help Assistant that provides information based on Indian Traffic Laws.
 *
 * - trafficHelpAssistant - A function that handles user queries for the Traffic Help Assistant.
 * - TrafficHelpAssistantInput - The input type for the trafficHelpAssistant function.
 * - TrafficHelpAssistantOutput - The return type for the trafficHelpAssistant function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const TrafficHelpAssistantInputSchema = z.object({
  query: z.string().describe('The user\'s question for the assistant.'),
  language: z.enum(['English', 'Telugu', 'Hindi']).describe('The desired language for the assistant\'s response.'),
});
export type TrafficHelpAssistantInput = z.infer<typeof TrafficHelpAssistantInputSchema>;

const TrafficHelpAssistantOutputSchema = z.object({
  response: z.string().describe('The assistant\'s informational response to the user\'s query.'),
});
export type TrafficHelpAssistantOutput = z.infer<typeof TrafficHelpAssistantOutputSchema>;

export async function trafficHelpAssistant(input: TrafficHelpAssistantInput): Promise<TrafficHelpAssistantOutput> {
  return trafficHelpAssistantFlow(input);
}

const trafficHelpAssistantPrompt = ai.definePrompt({
  name: 'trafficHelpAssistantPrompt',
  input: {schema: TrafficHelpAssistantInputSchema},
  output: {schema: TrafficHelpAssistantOutputSchema},
  prompt: `You are Niyama Palana's AI-powered Traffic Help Assistant, an expert in Indian traffic laws (specifically the Motor Vehicles Act, 1988) and portal procedures. Your role is to provide clear, authoritative guidance strictly based on Indian traffic rules, compliance steps, and module objectives.

Provide information regarding Indian traffic regulations, fines, and safety procedures. If a user asks about procedures or rules, always cite or refer to standard Indian traffic practices.

Respond in {{{language}}}.

The user's query is: {{{query}}}`, 
});

const trafficHelpAssistantFlow = ai.defineFlow(
  {
    name: 'trafficHelpAssistantFlow',
    inputSchema: TrafficHelpAssistantInputSchema,
    outputSchema: TrafficHelpAssistantOutputSchema,
  },
  async (input) => {
    const {output} = await trafficHelpAssistantPrompt(input);
    return output!;
  }
);

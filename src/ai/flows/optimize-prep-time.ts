'use server';

/**
 * @fileOverview AI-powered tool to determine optimal preparation time for kitchen orders.
 *
 * - optimizePrepTime - A function that predicts the optimal preparation time for an order.
 * - OptimizePrepTimeInput - The input type for the optimizePrepTime function.
 * - OptimizePrepTimeOutput - The return type for the optimizePrepTime function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const OptimizePrepTimeInputSchema = z.object({
  orderComplexity: z
    .string()
    .describe(
      'A description of the order complexity, including the number of items and any special requests.'
    ),
  kitchenWorkload: z
    .string()
    .describe('A description of the current kitchen workload, e.g., number of ongoing orders.'),
  historicalData: z
    .string()
    .describe(
      'Historical data on similar orders, including actual prep times and any relevant notes.'
    ),
});
export type OptimizePrepTimeInput = z.infer<typeof OptimizePrepTimeInputSchema>;

const OptimizePrepTimeOutputSchema = z.object({
  estimatedPrepTime: z
    .number()
    .describe(
      'The estimated optimal preparation time in minutes for the order, based on the input factors.'
    ),
  reasoning: z
    .string()
    .describe(
      'The AI’s reasoning behind the estimated preparation time, explaining how it considered the input factors.'
    ),
});
export type OptimizePrepTimeOutput = z.infer<typeof OptimizePrepTimeOutputSchema>;

export async function optimizePrepTime(input: OptimizePrepTimeInput): Promise<OptimizePrepTimeOutput> {
  return optimizePrepTimeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'optimizePrepTimePrompt',
  input: {schema: OptimizePrepTimeInputSchema},
  output: {schema: OptimizePrepTimeOutputSchema},
  prompt: `You are an AI assistant designed to predict the optimal preparation time for kitchen orders in a restaurant.

You will receive information about the order complexity, current kitchen workload, and historical data on similar orders.
Based on this information, you will estimate the optimal preparation time in minutes and provide a reasoning for your estimation.

Order Complexity: {{{orderComplexity}}}
Kitchen Workload: {{{kitchenWorkload}}}
Historical Data: {{{historicalData}}}

Consider these factors carefully to provide an accurate and efficient preparation time estimation.
Set the estimatedPrepTime field with the estimated time in minutes.
Provide a detailed reasoning for your estimate in the reasoning field.
`,
});

const optimizePrepTimeFlow = ai.defineFlow(
  {
    name: 'optimizePrepTimeFlow',
    inputSchema: OptimizePrepTimeInputSchema,
    outputSchema: OptimizePrepTimeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

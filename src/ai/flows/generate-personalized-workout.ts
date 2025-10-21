'use server';

/**
 * @fileOverview AI agent that generates a personalized workout routine based on user input, preferences, fitness level, and logged data.
 *
 * - generatePersonalizedWorkout - A function that handles the workout routine generation process.
 * - GeneratePersonalizedWorkoutInput - The input type for the generatePersonalizedWorkout function.
 * - GeneratePersonalizedWorkoutOutput - The return type for the generatePersonalizedWorkout function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GeneratePersonalizedWorkoutInputSchema = z.object({
  preferences: z
    .string()
    .describe('The users workout preferences e.g. target muscle groups, workout types.'),
  fitnessLevel: z
    .string()
    .describe('The users fitness level e.g. beginner, intermediate, advanced.'),
  loggedData: z
    .string()
    .describe(
      'The users workout history, including exercise types, duration, intensity, and notes.'
    ),
});
export type GeneratePersonalizedWorkoutInput = z.infer<
  typeof GeneratePersonalizedWorkoutInputSchema
>;

const GeneratePersonalizedWorkoutOutputSchema = z.object({
  workoutRoutine: z.string().describe('The generated workout routine. This should be formatted in Markdown. Include specific exercises, sets, reps, and rest times. For example: ### Day 1: Chest & Triceps\n\n**Barbell Bench Press**\n- 4 sets of 8-12 reps\n- Rest: 60-90 seconds'),
});
export type GeneratePersonalizedWorkoutOutput = z.infer<
  typeof GeneratePersonalizedWorkoutOutputSchema
>;

export async function generatePersonalizedWorkout(
  input: GeneratePersonalizedWorkoutInput
): Promise<GeneratePersonalizedWorkoutOutput> {
  return generatePersonalizedWorkoutFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generatePersonalizedWorkoutPrompt',
  input: {schema: GeneratePersonalizedWorkoutInputSchema},
  output: {schema: GeneratePersonalizedWorkoutOutputSchema},
  prompt: `You are an expert personal trainer.

You will use this information to generate a detailed, structured workout routine.

User Preferences: {{{preferences}}}
Fitness Level: {{{fitnessLevel}}}
Logged Data: {{{loggedData}}}

Generate a workout routine that is tailored to the user's preferences, fitness level, and logged data. 
The output should be formatted in Markdown. 
Be specific about sets, reps, and provide instructions for each exercise. Organize the response by day or muscle group.

Example Format:
### Day 1: Chest & Triceps

**Barbell Bench Press**
- 4 sets of 8-12 reps
- Rest: 60-90 seconds

**Incline Dumbbell Press**
- 3 sets of 10-15 reps
- Rest: 60 seconds

... continue for all exercises.

Workout Routine:`,
});

const generatePersonalizedWorkoutFlow = ai.defineFlow(
  {
    name: 'generatePersonalizedWorkoutFlow',
    inputSchema: GeneratePersonalizedWorkoutInputSchema,
    outputSchema: GeneratePersonalizedWorkoutOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

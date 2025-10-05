'use server';

import {
  generatePersonalizedWorkout,
  type GeneratePersonalizedWorkoutInput,
  type GeneratePersonalizedWorkoutOutput,
} from '@/ai/flows/generate-personalized-workout';

export async function generateWorkoutAction(
  input: GeneratePersonalizedWorkoutInput
): Promise<GeneratePersonalizedWorkoutOutput | null> {
  try {
    const result = await generatePersonalizedWorkout(input);
    return result;
  } catch (error) {
    console.error('Error generating workout:', error);
    return null;
  }
}

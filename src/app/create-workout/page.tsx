import type { Metadata } from 'next';
import { CreateWorkoutForm } from '@/components/create-workout/create-workout-form';
import { Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Create a Workout | StatStrike',
  description: 'Get personalized workout recommendations from our AI trainer.',
};

export default function CreateWorkoutPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="space-y-2 text-center">
        <Sparkles className="mx-auto h-12 w-12 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight">AI Personal Trainer</h1>
        <p className="text-muted-foreground">
          Select the muscle groups you want to target, and our AI will generate a custom workout for you.
        </p>
      </div>
      <CreateWorkoutForm />
    </div>
  );
}

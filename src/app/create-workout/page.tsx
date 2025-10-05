import type { Metadata } from 'next';
import { CreateWorkoutForm } from '@/components/create-workout/create-workout-form';
import { Sparkles } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Create a Workout | StatStrike',
  description: 'Get personalized workout recommendations from our AI trainer.',
};

export default function CreateWorkoutPage() {
  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div className="space-y-2 text-center">
        <Sparkles className="mx-auto h-12 w-12 text-primary" />
        <h1 className="text-3xl font-bold tracking-tight">AI Personal Trainer</h1>
        <p className="text-muted-foreground">
          Fill out the form below to get a custom workout routine generated just for you.
        </p>
      </div>
      <CreateWorkoutForm />
    </div>
  );
}

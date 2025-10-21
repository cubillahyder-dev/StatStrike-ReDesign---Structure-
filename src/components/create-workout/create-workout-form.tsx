'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateWorkoutAction } from '@/lib/actions';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Loader2, Sparkles, Save } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';

const formSchema = z.object({
  preferences: z.string().min(10, 'Please describe your preferences in more detail.'),
  fitnessLevel: z.enum(['beginner', 'intermediate', 'advanced']),
  loggedData: z.string().optional(),
});

type FormValues = z.infer<typeof formSchema>;

type CustomWorkout = {
  id: string;
  title: string;
  routine: string;
}

export function CreateWorkoutForm() {
  const [workoutRoutine, setWorkoutRoutine] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const router = useRouter();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      preferences: '',
      loggedData: '',
    },
  });

  async function onSubmit(values: FormValues) {
    setIsLoading(true);
    setWorkoutRoutine(null);
    try {
      const result = await generateWorkoutAction(values);
      if (result?.workoutRoutine) {
        setWorkoutRoutine(result.workoutRoutine);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: 'Failed to generate workout. Please try again.',
        });
      }
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'An unexpected error occurred. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  }

  const handleSaveWorkout = () => {
    if (!workoutRoutine) return;

    const title = prompt("Enter a title for your workout template:", "My Custom Workout");
    if (!title) return; // User cancelled prompt

    const newWorkout: CustomWorkout = {
      id: `custom-${Date.now()}`,
      title,
      routine: workoutRoutine,
    };

    const existingWorkouts: CustomWorkout[] = JSON.parse(localStorage.getItem('customWorkouts') || '[]');
    const updatedWorkouts = [...existingWorkouts, newWorkout];
    localStorage.setItem('customWorkouts', JSON.stringify(updatedWorkouts));

    toast({
      title: 'Workout Saved!',
      description: `"${title}" has been saved to your workout templates.`,
    });
    
    router.push('/programs');
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardContent className="pt-6">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="fitnessLevel"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Fitness Level</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your fitness level" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value="beginner">Beginner</SelectItem>
                        <SelectItem value="intermediate">Intermediate</SelectItem>
                        <SelectItem value="advanced">Advanced</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="preferences"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Workout Preferences</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., I want to focus on building my chest and arms. I prefer using dumbbells and barbells, and I can work out 3 times a week."
                        rows={4}
                        {...field}
                      />
                    </FormControl>
                    <FormDescription>
                      Describe your goals, preferred workout types, available equipment, and frequency.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="loggedData"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Workout History (Optional)</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., Last week I bench pressed 135lbs for 3 sets of 8. My squats feel weak."
                        rows={3}
                        {...field}
                      />
                    </FormControl>
                     <FormDescription>
                      Provide any recent workout data for better personalization.
                    </FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" disabled={isLoading} className="w-full">
                {isLoading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Generating...
                  </>
                ) : (
                  <>
                    <Sparkles className="mr-2 h-4 w-4" />
                    Generate My Workout
                  </>
                )}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
        <div className="flex flex-col items-center justify-center space-y-4 rounded-lg border border-dashed p-8 text-center">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="font-semibold">Your personalized workout is being created...</p>
            <p className="text-sm text-muted-foreground">This may take a moment.</p>
        </div>
      )}

      {workoutRoutine && (
        <Card className="bg-primary/5">
          <CardHeader>
            <CardTitle className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sparkles className="h-6 w-6 text-primary" />
                Your Personalized Workout Routine
              </div>
              <Button onClick={handleSaveWorkout}>
                <Save className="mr-2 h-4 w-4" />
                Save Template
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="prose prose-sm max-w-none whitespace-pre-wrap rounded-md bg-background/50 p-4 font-sans text-foreground">
                {workoutRoutine}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}

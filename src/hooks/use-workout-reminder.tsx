'use client';

import { useEffect } from 'react';
import { useToast } from './use-toast';
import { format } from 'date-fns';

type ScheduledWorkout = {
  id: string;
  exercise: string;
  date: string; // Stored as ISO string
};

export function useWorkoutReminder() {
  const { toast } = useToast();

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const scheduledWorkouts: ScheduledWorkout[] = JSON.parse(
        localStorage.getItem('scheduledWorkouts') || '[]'
      );

      const upcomingWorkouts = scheduledWorkouts.filter(workout => {
        const workoutDate = new Date(workout.date);
        // Check if the workout is today and the time is now (down to the minute)
        return (
          workoutDate.getFullYear() === now.getFullYear() &&
          workoutDate.getMonth() === now.getMonth() &&
          workoutDate.getDate() === now.getDate() &&
          workoutDate.getHours() === now.getHours() &&
          workoutDate.getMinutes() === now.getMinutes()
        );
      });

      upcomingWorkouts.forEach(workout => {
        toast({
          title: 'Workout Reminder!',
          description: `Time for your "${workout.exercise}" session. Let's get moving!`,
        });
        
        // Remove the workout from local storage after notification
        const remainingWorkouts = scheduledWorkouts.filter(w => w.id !== workout.id);
        localStorage.setItem('scheduledWorkouts', JSON.stringify(remainingWorkouts));
      });
    }, 60000); // Check every minute

    return () => clearInterval(interval);
  }, [toast]);
}

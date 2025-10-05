'use client';

import { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, Trash2, History } from 'lucide-react';
import { format } from 'date-fns';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';

type ScheduledWorkout = {
  id: string;
  exercise: string;
  date: string; // ISO string
};

type Workout = {
  exercise: string;
  duration: string;
  intensity: string;
  date: string;
};

export default function SchedulePage() {
  const [scheduledWorkouts, setScheduledWorkouts] = useState<
    ScheduledWorkout[]
  >([]);
  const [workoutHistory, setWorkoutHistory] = useState<Workout[]>([]);
  const { toast } = useToast();

  useEffect(() => {
    const storedScheduledWorkouts = localStorage.getItem('scheduledWorkouts');
    if (storedScheduledWorkouts) {
      const parsedWorkouts: ScheduledWorkout[] = JSON.parse(
        storedScheduledWorkouts
      );
      const sortedWorkouts = parsedWorkouts.sort(
        (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
      );
      setScheduledWorkouts(sortedWorkouts);
    }

    const storedWorkoutHistory = localStorage.getItem('workoutHistory');
    if (storedWorkoutHistory) {
      setWorkoutHistory(JSON.parse(storedWorkoutHistory));
    }
  }, []);

  const handleDelete = (workoutId: string) => {
    const updatedWorkouts = scheduledWorkouts.filter(w => w.id !== workoutId);
    setScheduledWorkouts(updatedWorkouts);
    localStorage.setItem('scheduledWorkouts', JSON.stringify(updatedWorkouts));
  };

  const handleClearHistory = () => {
    setWorkoutHistory([]);
    localStorage.removeItem('workoutHistory');
    toast({
      title: 'Workout History Cleared',
      description: 'All your past workouts have been deleted.',
    });
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Your Schedule</h1>
        <p className="text-muted-foreground">
          A list of your upcoming workout sessions.
        </p>
      </div>

      {scheduledWorkouts.length > 0 ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {scheduledWorkouts.map(workout => (
            <Card key={workout.id}>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {workout.exercise}
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => handleDelete(workout.id)}
                    className="h-8 w-8"
                  >
                    <Trash2 className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </CardTitle>
                <CardDescription>Upcoming Session</CardDescription>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="flex items-center text-sm text-muted-foreground">
                  <Calendar className="mr-2 h-4 w-4" />
                  <span>{format(new Date(workout.date), 'PPP')}</span>
                </div>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Clock className="mr-2 h-4 w-4" />
                  <span>{format(new Date(workout.date), 'p')}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <Card className="flex h-64 flex-col items-center justify-center text-center">
          <CardHeader>
            <CardTitle>No Scheduled Workouts</CardTitle>
            <CardDescription>
              You have no upcoming workouts. Go to the workout log to schedule
              one!
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      <div className="space-y-4">
        <div className="flex items-center gap-2">
          <History className="h-6 w-6 text-muted-foreground" />
          <h2 className="text-2xl font-bold tracking-tight">Workout History</h2>
        </div>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Workout History</CardTitle>
              <CardDescription>
                A log of your previously completed workouts.
              </CardDescription>
            </div>
            {workoutHistory.length > 0 && (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive">
                    <Trash2 className="mr-2 h-4 w-4" /> Clear History
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone. This will permanently delete
                      your workout history.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction onClick={handleClearHistory}>
                      Delete
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Exercise</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Intensity</TableHead>
                  <TableHead className="text-right">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {workoutHistory.length > 0 ? (
                  workoutHistory.map((workout, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">
                        {workout.exercise}
                      </TableCell>
                      <TableCell>{workout.duration}</TableCell>
                      <TableCell>{workout.intensity}</TableCell>
                      <TableCell className="text-right">
                        {workout.date}
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                      No workout history found.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

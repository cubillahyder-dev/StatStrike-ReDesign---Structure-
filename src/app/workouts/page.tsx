'use client';

import type { Metadata } from 'next';
import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

// export const metadata: Metadata = { // Metadata must be defined in a server component
//   title: 'Workouts | StatStrike',
//   description: 'Log your workout sessions and view your history.',
// };

const initialWorkoutHistory = [
  { exercise: 'Bench Press', duration: '45 min', intensity: 'High', date: '2024-07-21' },
  { exercise: 'Squat', duration: '60 min', intensity: 'High', date: '2024-07-20' },
  { exercise: 'Deadlift', duration: '30 min', intensity: 'High', date: '2024-07-19' },
  { exercise: 'Yoga', duration: '60 min', intensity: 'Low', date: '2024-07-18' },
  { exercise: 'Running', duration: '30 min', intensity: 'Medium', date: '2024-07-17' },
];

type Workout = {
  exercise: string;
  duration: string;
  intensity: string;
  date: string;
};

export default function WorkoutsPage() {
  const [workoutHistory, setWorkoutHistory] = useState<Workout[]>([]);

  useEffect(() => {
    // Ensure this runs only on the client
    const storedWorkouts = localStorage.getItem('workoutHistory');
    if (storedWorkouts) {
      setWorkoutHistory(JSON.parse(storedWorkouts));
    } else {
      // If no history, you can set it to the initial static data or leave it empty
      setWorkoutHistory(initialWorkoutHistory);
      localStorage.setItem('workoutHistory', JSON.stringify(initialWorkoutHistory));
    }
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Workouts</h1>
      <Tabs defaultValue="log" className="space-y-4">
        <TabsList>
          <TabsTrigger value="log">Log Workout</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>
        <TabsContent value="log">
          <Card>
            <CardHeader>
              <CardTitle>Log a New Session</CardTitle>
              <CardDescription>
                Fill in the details of your workout.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="exercise-type">Exercise Type</Label>
                <Input id="exercise-type" placeholder="e.g. Bench Press, Running" />
              </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <Input id="duration" type="number" placeholder="e.g. 45" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="intensity">Intensity</Label>
                  <Select>
                    <SelectTrigger id="intensity">
                      <SelectValue placeholder="Select intensity" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea
                  id="notes"
                  placeholder="Any notes about your performance, feelings, etc."
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button>Save Workout</Button>
            </CardFooter>
          </Card>
        </TabsContent>
        <TabsContent value="history">
          <Card>
            <CardHeader>
              <CardTitle>Workout History</CardTitle>
              <CardDescription>
                A log of your previously completed workouts.
              </CardDescription>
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
                  {workoutHistory.map((workout, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{workout.exercise}</TableCell>
                      <TableCell>{workout.duration}</TableCell>
                      <TableCell>{workout.intensity}</TableCell>
                      <TableCell className="text-right">{workout.date}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

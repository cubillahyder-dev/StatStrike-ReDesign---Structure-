
'use client';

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
import { useToast } from '@/hooks/use-toast';
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"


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

type ScheduledWorkout = {
  id: string;
  exercise: string;
  date: string;
}

export default function CommunityPage() {
  const [workoutHistory, setWorkoutHistory] = useState<Workout[]>([]);
  const { toast } = useToast();

  const [exercise, setExercise] = useState('');
  const [duration, setDuration] = useState('');
  const [intensity, setIntensity] = useState('');
  const [notes, setNotes] = useState('');
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState(new Date().toTimeString().slice(0, 5));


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

  const handleSaveWorkout = () => {
     if (!exercise || !duration || !intensity || !date || !time) {
      toast({
        variant: "destructive",
        title: "Missing fields",
        description: "Please fill out all fields to log or schedule a workout.",
      });
      return;
    }

    const [hours, minutes] = time.split(':');
    const scheduledDateTime = new Date(date);
    scheduledDateTime.setHours(parseInt(hours, 10));
    scheduledDateTime.setMinutes(parseInt(minutes, 10));
    
    const now = new Date();

    if (scheduledDateTime > now) {
      // Schedule a workout
      const newScheduledWorkout: ScheduledWorkout = {
        id: `workout-${Date.now()}`,
        exercise,
        date: scheduledDateTime.toISOString(),
      };
      
      const existingScheduled = JSON.parse(localStorage.getItem('scheduledWorkouts') || '[]');
      const updatedScheduled = [...existingScheduled, newScheduledWorkout];
      localStorage.setItem('scheduledWorkouts', JSON.stringify(updatedScheduled));

      toast({
        title: "Workout Scheduled!",
        description: `"${exercise}" is scheduled for ${format(scheduledDateTime, "PPP 'at' p")}.`,
      });

    } else {
      // Log a past workout
      const newWorkout: Workout = {
        exercise,
        duration: `${duration} min`,
        intensity,
        date: format(scheduledDateTime, "yyyy-MM-dd"),
      };

      const updatedHistory = [newWorkout, ...workoutHistory];
      setWorkoutHistory(updatedHistory);
      localStorage.setItem('workoutHistory', JSON.stringify(updatedHistory));

      toast({
        title: "Workout Logged!",
        description: `Your "${exercise}" session has been saved.`,
      });
    }

    // Reset form
    setExercise('');
    setDuration('');
    setIntensity('');
    setNotes('');
    setDate(new Date());
    setTime(new Date().toTimeString().slice(0, 5));
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Workouts</h1>
      <Tabs defaultValue="log" className="space-y-4">
        <TabsList>
          <TabsTrigger value="log">Log / Schedule</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>
        <TabsContent value="log">
          <Card>
            <CardHeader>
              <CardTitle>Log or Schedule a Session</CardTitle>
              <CardDescription>
                Fill in the details to log a past workout or schedule a future one.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="exercise-type">Exercise Type</Label>
                <Input id="exercise-type" placeholder="e.g. Bench Press, Running" value={exercise} onChange={e => setExercise(e.target.value)} />
              </div>
               <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                 <div className="space-y-2">
                    <Label htmlFor="date">Date</Label>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                                variant={"outline"}
                                className={cn(
                                "w-full justify-start text-left font-normal",
                                !date && "text-muted-foreground"
                                )}
                            >
                                <CalendarIcon className="mr-2 h-4 w-4" />
                                {date ? format(date, "PPP") : <span>Pick a date</span>}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                            <Calendar
                                mode="single"
                                selected={date}
                                onSelect={setDate}
                                initialFocus
                            />
                        </PopoverContent>
                    </Popover>
                 </div>
                 <div className="space-y-2">
                    <Label htmlFor="time">Time</Label>
                    <Input id="time" type="time" value={time} onChange={e => setTime(e.target.value)} />
                 </div>
               </div>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="duration">Duration (minutes)</Label>
                  <Input id="duration" type="number" placeholder="e.g. 45" value={duration} onChange={e => setDuration(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="intensity">Intensity</Label>
                  <Select onValueChange={setIntensity} value={intensity}>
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
                  value={notes} 
                  onChange={e => setNotes(e.target.value)}
                />
              </div>
            </CardContent>
            <CardFooter>
              <Button onClick={handleSaveWorkout}>Save Workout</Button>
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

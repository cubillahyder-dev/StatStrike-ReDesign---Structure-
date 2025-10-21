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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger, DialogClose } from '@/components/ui/dialog';
import { Calendar as CalendarIcon, PlusCircle, Trash2 } from "lucide-react"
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
  const [scheduledWorkouts, setScheduledWorkouts] = useState<ScheduledWorkout[]>([]);
  const [isFormOpen, setIsFormOpen] = useState(false);


  useEffect(() => {
    // Ensure this runs only on the client
    const storedWorkouts = localStorage.getItem('workoutHistory');
    if (storedWorkouts) {
      setWorkoutHistory(JSON.parse(storedWorkouts));
    } else {
      setWorkoutHistory(initialWorkoutHistory);
      localStorage.setItem('workoutHistory', JSON.stringify(initialWorkoutHistory));
    }
    
    const storedScheduled = localStorage.getItem('scheduledWorkouts');
    if (storedScheduled) {
      setScheduledWorkouts(JSON.parse(storedScheduled));
    }
  }, []);

  const handleDayClick = (day: Date) => {
    setDate(day);
    setIsFormOpen(true);
  };
  
  const handleDeleteWorkout = (workoutId: string) => {
    const updatedWorkouts = scheduledWorkouts.filter((w) => w.id !== workoutId);
    setScheduledWorkouts(updatedWorkouts);
    localStorage.setItem('scheduledWorkouts', JSON.stringify(updatedWorkouts));
    toast({
      title: 'Workout Deleted',
      description: 'The scheduled workout has been removed.',
    });
  };

  const handleSaveWorkout = () => {
     if (!exercise || !date || !time) {
      toast({
        variant: "destructive",
        title: "Missing fields",
        description: "Please fill out all required fields.",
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
      
      const updatedScheduled = [...scheduledWorkouts, newScheduledWorkout];
      setScheduledWorkouts(updatedScheduled)
      localStorage.setItem('scheduledWorkouts', JSON.stringify(updatedScheduled));

      toast({
        title: "Workout Scheduled!",
        description: `"${exercise}" is scheduled for ${format(scheduledDateTime, "PPP 'at' p")}.`,
      });

    } else {
      // Log a past workout
      if (!duration || !intensity) {
         toast({
            variant: "destructive",
            title: "Missing fields",
            description: "Duration and intensity are required for logging past workouts.",
        });
        return;
      }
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

    // Reset form and close dialog
    setExercise('');
    setDuration('');
    setIntensity('');
    setNotes('');
    setDate(new Date());
    setTime(new Date().toTimeString().slice(0, 5));
    setIsFormOpen(false);
  };
  
  const scheduledDays = scheduledWorkouts.map(w => new Date(w.date));


  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Workouts</h1>
      <Tabs defaultValue="schedule" className="space-y-4">
        <TabsList>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>
        <TabsContent value="schedule">
           <Card>
            <CardHeader>
              <CardTitle>Workout Calendar</CardTitle>
              <CardDescription>
                View your schedule and click a date to add a workout.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Calendar
                mode="multiple"
                selected={scheduledDays}
                onDayClick={handleDayClick}
                className="p-0 [&_button]:h-12 [&_button]:w-12 [&_td]:w-12"
                components={{
                  DayContent: ({ date }) => {
                    const workoutsOnDay = scheduledWorkouts.filter(
                      (w) => format(new Date(w.date), 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
                    );
                    return (
                      <div className="relative h-full w-full">
                        <span className="relative z-10">{format(date, 'd')}</span>
                        {workoutsOnDay.length > 0 && (
                            <div className="absolute bottom-1 left-1/2 -translate-x-1/2 flex space-x-1">
                                {workoutsOnDay.slice(0, 3).map((w, i) => (
                                    <div key={i} className="h-1.5 w-1.5 rounded-full bg-primary" />
                                ))}
                            </div>
                        )}
                      </div>
                    );
                  },
                }}
              />
            </CardContent>
          </Card>
           <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Schedule or Log a Workout</DialogTitle>
                <DialogDescription>
                  Selected date: {date ? format(date, 'PPP') : 'No date selected'}.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                 <div className="space-y-2">
                    <Label htmlFor="exercise-type">Exercise Type</Label>
                    <Input id="exercise-type" placeholder="e.g. Bench Press, Running" value={exercise} onChange={e => setExercise(e.target.value)} />
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="time">Time</Label>
                    <Input id="time" type="time" value={time} onChange={e => setTime(e.target.value)} />
                 </div>
                 <p className="text-sm text-muted-foreground pt-2">For past workouts, please fill in duration and intensity.</p>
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
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setIsFormOpen(false)}>Cancel</Button>
                <Button onClick={handleSaveWorkout}>Save</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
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

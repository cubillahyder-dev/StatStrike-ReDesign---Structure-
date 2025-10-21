
'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { programs } from '@/lib/workout-data';
import { Bot, ArrowRight, Trash2, History, Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect, useMemo } from 'react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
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
import { format } from 'date-fns';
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
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Calendar } from "@/components/ui/calendar"

type ScheduledWorkout = {
  id: string;
  exercise: string;
  date: string; // ISO string
  notes?: string;
};

type Workout = {
  exercise: string;
  duration: string;
  intensity: string;
  date: string;
};

type CustomWorkout = {
  id: string;
  title: string;
  routine: string;
}

const WORKOUTS_PER_PAGE = 5;

export default function ProgramsPage() {
  const { toast } = useToast();
  const router = useRouter();

  const [scheduledWorkouts, setScheduledWorkouts] = useState<ScheduledWorkout[]>([]);
  const [workoutHistory, setWorkoutHistory] = useState<Workout[]>([]);
  const [customWorkouts, setCustomWorkouts] = useState<CustomWorkout[]>([]);
  
  const [exercise, setExercise] = useState('');
  const [durationHours, setDurationHours] = useState('');
  const [durationMinutes, setDurationMinutes] = useState('');
  const [intensity, setIntensity] = useState('');
  const [notes, setNotes] = useState('');
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [time, setTime] = useState(new Date().toTimeString().slice(0, 5));
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);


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
    
    const storedCustomWorkouts = localStorage.getItem('customWorkouts');
    if (storedCustomWorkouts) {
      setCustomWorkouts(JSON.parse(storedCustomWorkouts));
    }
  }, []);

  const paginatedHistory = useMemo(() => {
    const startIndex = (currentPage - 1) * WORKOUTS_PER_PAGE;
    return workoutHistory.slice(startIndex, startIndex + WORKOUTS_PER_PAGE);
  }, [workoutHistory, currentPage]);

  const totalPages = Math.ceil(workoutHistory.length / WORKOUTS_PER_PAGE);

  const handleDayClick = (day: Date) => {
    setDate(day);
    setIsFormOpen(true);
  };

  const handleDelete = (workoutId: string) => {
    const updatedWorkouts = scheduledWorkouts.filter(w => w.id !== workoutId);
    setScheduledWorkouts(updatedWorkouts);
    localStorage.setItem('scheduledWorkouts', JSON.stringify(updatedWorkouts));
  };
  
  const handleDeleteCustomWorkout = (workoutId: string) => {
    const updatedCustomWorkouts = customWorkouts.filter(w => w.id !== workoutId);
    setCustomWorkouts(updatedCustomWorkouts);
    localStorage.setItem('customWorkouts', JSON.stringify(updatedCustomWorkouts));
    toast({
        title: 'Workout Deleted',
        description: 'The custom workout template has been removed.',
    });
  };

  const handleStartProgram = (programId: string, programTitle: string) => {
    toast({
      title: 'Program Started!',
      description: `You have started the "${programTitle}" program.`,
    });
    router.push(`/active-workout?program=${programId}`);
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
        notes,
      };
      
      const updatedScheduled = [...scheduledWorkouts, newScheduledWorkout].sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
      setScheduledWorkouts(updatedScheduled)
      localStorage.setItem('scheduledWorkouts', JSON.stringify(updatedScheduled));

      toast({
        title: "Workout Scheduled!",
        description: `"${exercise}" is scheduled for ${format(scheduledDateTime, "PPP 'at' p")}.`,
      });

    } else {
      // Log a past workout
      const totalMinutes = (parseInt(durationHours || '0') * 60) + parseInt(durationMinutes || '0');
      if (totalMinutes === 0 || !intensity) {
         toast({
            variant: "destructive",
            title: "Missing fields",
            description: "Duration and intensity are required for logging past workouts.",
        });
        return;
      }
      const newWorkout: Workout = {
        exercise,
        duration: `${totalMinutes} min`,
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
    setDurationHours('');
    setDurationMinutes('');
    setIntensity('');
    setNotes('');
    setDate(new Date());
    setTime(new Date().toTimeString().slice(0, 5));
    setIsFormOpen(false);
  };

  const scheduledDays = scheduledWorkouts.map(w => new Date(w.date));
  
  const focusedStrikeSet = {
    title: 'Focused Strike Set',
    rounds: 5,
    minutes: 15,
    kcal: 200,
    image: programs.find(p => p.id === 'sparring-session')?.image
  };
  
  const focusedKickSet = {
    title: 'Focused Kick Set',
    rounds: 4,
    minutes: 12,
    kcal: 180,
    image: PlaceHolderImages.find(img => img.id === 'program-kicking'),
  };

  const isSchedulingFuture = useMemo(() => {
    if (!date || !time) return false;
    const [hours, minutes] = time.split(':');
    const scheduledDateTime = new Date(date);
    scheduledDateTime.setHours(parseInt(hours, 10));
    scheduledDateTime.setMinutes(parseInt(minutes, 10));
    return scheduledDateTime > new Date();
  }, [date, time]);

  return (
    <div className="space-y-4">
       <Tabs defaultValue="workouts" className="space-y-4">
        <TabsList>
          <TabsTrigger value="workouts">Workouts</TabsTrigger>
          <TabsTrigger value="custom">Custom</TabsTrigger>
          <TabsTrigger value="schedule">Schedule</TabsTrigger>
          <TabsTrigger value="ai-coach">A.I. Coach</TabsTrigger>
        </TabsList>
        <TabsContent value="workouts">
          <div className="space-y-4">
            {focusedStrikeSet.image && (
              <Card className="relative w-full overflow-hidden border-0 bg-card text-card-foreground shadow-lg rounded-lg">
                <div className="absolute inset-0">
                    <Image
                      src={focusedStrikeSet.image.imageUrl}
                      alt={focusedStrikeSet.image.description}
                      fill
                      className="object-cover brightness-50"
                      data-ai-hint={focusedStrikeSet.image.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="relative flex flex-col h-full">
                    <CardContent className="p-6 flex-1">
                        <div className="flex items-center justify-between">
                            <h2 className="text-3xl font-bold text-white uppercase tracking-wider">{focusedStrikeSet.title}</h2>
                        </div>
                    </CardContent>
                    <CardContent className="p-6 bg-transparent">
                        <div className="flex justify-between text-center text-white">
                            <div>
                                <p className="text-3xl font-bold">{focusedStrikeSet.rounds}</p>
                                <p className="text-xs text-muted-foreground uppercase">RNDS</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold">{focusedStrikeSet.minutes}</p>
                                <p className="text-xs text-muted-foreground uppercase">MIN</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold">{focusedStrikeSet.kcal}</p>
                                <p className="text-xs text-muted-foreground uppercase">KCAL</p>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="p-0">
                        <Button 
                          className="w-full h-14 rounded-none rounded-b-lg text-lg bg-primary hover:bg-primary/90 text-primary-foreground"
                          onClick={() => handleStartProgram('sparring-session', 'Focused Strike Set')}
                        >
                            Start workout
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </CardFooter>
                </div>
            </Card>
            )}
            {focusedKickSet.image && (
              <Card className="relative w-full overflow-hidden border-0 bg-card text-card-foreground shadow-lg rounded-lg">
                <div className="absolute inset-0">
                    <Image
                      src={focusedKickSet.image.imageUrl}
                      alt={focusedKickSet.image.description}
                      fill
                      className="object-cover brightness-50"
                      data-ai-hint={focusedKickSet.image.imageHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                </div>
                <div className="relative flex flex-col h-full">
                    <CardContent className="p-6 flex-1">
                        <div className="flex items-center justify-between">
                            <h2 className="text-3xl font-bold text-white uppercase tracking-wider">{focusedKickSet.title}</h2>
                        </div>
                    </CardContent>
                    <CardContent className="p-6 bg-transparent">
                        <div className="flex justify-between text-center text-white">
                            <div>
                                <p className="text-3xl font-bold">{focusedKickSet.rounds}</p>
                                <p className="text-xs text-muted-foreground uppercase">RNDS</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold">{focusedKickSet.minutes}</p>
                                <p className="text-xs text-muted-foreground uppercase">MIN</p>
                            </div>
                            <div>
                                <p className="text-3xl font-bold">{focusedKickSet.kcal}</p>
                                <p className="text-xs text-muted-foreground uppercase">KCAL</p>
                            </div>
                        </div>
                    </CardContent>
                    <CardFooter className="p-0">
                        <Button 
                          className="w-full h-14 rounded-none rounded-b-lg text-lg bg-primary hover:bg-primary/90 text-primary-foreground"
                          onClick={() => handleStartProgram('sparring-session', 'Focused Kick Set')}
                        >
                            Start workout
                            <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </CardFooter>
                </div>
            </Card>
            )}
          </div>
        </TabsContent>
         <TabsContent value="custom">
            <div className="space-y-4">
              {customWorkouts.length > 0 ? (
                customWorkouts.map((workout) => (
                  <Card key={workout.id}>
                    <CardHeader>
                      <CardTitle>{workout.title}</CardTitle>
                      <CardDescription>Custom AI-generated workout.</CardDescription>
                    </CardHeader>
                    <CardContent className="whitespace-pre-wrap font-mono text-sm p-4 bg-muted/50 rounded-md">
                      {workout.routine.substring(0, 150)}...
                    </CardContent>
                    <CardFooter className="flex justify-between pt-4">
                      <Button disabled>
                        <ArrowRight className="mr-2 h-5 w-5" />
                        Start Workout
                      </Button>
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button variant="destructive" size="icon">
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                            <AlertDialogDescription>
                              This will permanently delete your custom workout template.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction onClick={() => handleDeleteCustomWorkout(workout.id)}>
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </CardFooter>
                  </Card>
                ))
              ) : (
                <Card className="text-center p-8 border-2 border-dashed">
                    <Bot className="mx-auto h-12 w-12 text-muted-foreground" />
                    <h3 className="mt-4 text-xl font-semibold">No Custom Workouts Yet</h3>
                    <p className="mt-2 text-muted-foreground">Create a personalized workout with our A.I. Coach!</p>
                    <Button asChild className="mt-6">
                        <Link href="/create-workout">
                            <Plus className="mr-2" /> Create AI Workout
                        </Link>
                    </Button>
                </Card>
              )}
            </div>
        </TabsContent>
        <TabsContent value="schedule" className="space-y-4">
            <Card>
                <CardHeader>
                    <CardTitle>Workout Calendar</CardTitle>
                    <CardDescription>
                    View your schedule and click a date to add a workout.
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center">
                    <Calendar
                    mode="multiple"
                    selected={scheduledDays}
                    onDayClick={handleDayClick}
                    className="p-0"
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
            <Card>
                <CardHeader>
                    <CardTitle>Upcoming Workouts</CardTitle>
                </CardHeader>
                <CardContent>
                    {scheduledWorkouts.filter(w => new Date(w.date) >= new Date()).length > 0 ? (
                    <ul className="space-y-4">
                        {scheduledWorkouts.filter(w => new Date(w.date) >= new Date()).map(w => (
                            <li key={w.id} className="flex items-start justify-between p-3 rounded-md hover:bg-muted/50">
                            <div className="flex-1">
                                <p className="font-semibold">{w.exercise}</p>
                                <p className="text-sm text-muted-foreground">{format(new Date(w.date), "PPP 'at' p")}</p>
                                {w.notes && (
                                    <p className="text-sm text-muted-foreground mt-1 italic">Note: "{w.notes}"</p>
                                )}
                            </div>
                            <Button variant="ghost" size="icon" onClick={() => handleDelete(w.id)}>
                                <Trash2 className="h-4 w-4" />
                            </Button>
                            </li>
                        ))}
                    </ul>
                    ) : (
                    <p className="text-muted-foreground text-center py-4">No upcoming workouts scheduled.</p>
                    )}
                </CardContent>
            </Card>
            <Card>
                <CardHeader>
                    <CardTitle>Workout History</CardTitle>
                    <CardDescription>Review your past workout sessions.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead>Exercise</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Duration</TableHead>
                        <TableHead>Intensity</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {paginatedHistory.map((workout, index) => (
                        <TableRow key={index}>
                            <TableCell className="font-medium">{workout.exercise}</TableCell>
                            <TableCell>{workout.date}</TableCell>
                            <TableCell>{workout.duration}</TableCell>
                            <TableCell className="capitalize">{workout.intensity}</TableCell>
                        </TableRow>
                        ))}
                    </TableBody>
                    </Table>
                    {workoutHistory.length === 0 && (
                    <div className="text-center p-8 text-muted-foreground">
                        You have no workout history yet.
                    </div>
                    )}
                </CardContent>
                {totalPages > 1 && (
                    <CardFooter className="flex items-center justify-between">
                    <Button
                        variant="outline"
                        onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                        disabled={currentPage === 1}
                    >
                        <ChevronLeft className="mr-2" />
                        Previous
                    </Button>
                    <span className="text-sm text-muted-foreground">
                        Page {currentPage} of {totalPages}
                    </span>
                    <Button
                        variant="outline"
                        onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                        disabled={currentPage === totalPages}
                    >
                        Next
                        <ChevronRight className="ml-2" />
                    </Button>
                    </CardFooter>
                )}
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
                            <Label htmlFor="duration-hours">Hours</Label>
                            <Input id="duration-hours" type="number" placeholder="e.g., 1" value={durationHours} onChange={e => setDurationHours(e.target.value)} />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="duration-minutes">Minutes</Label>
                            <Input id="duration-minutes" type="number" placeholder="e.g., 30" value={durationMinutes} onChange={e => setDurationMinutes(e.target.value)} />
                        </div>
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
                    <div className="space-y-2">
                        <Label htmlFor="notes">Notes</Label>
                        <Textarea
                        id="notes"
                        placeholder="Notes for your upcoming workout, e.g., focus areas, goals."
                        value={notes} 
                        onChange={e => setNotes(e.target.value)}
                        />
                    </div>
                    </div>
                    <DialogFooter className="flex-row justify-end gap-2">
                      <Button variant="outline" onClick={() => setIsFormOpen(false)}>Cancel</Button>
                      <Button onClick={handleSaveWorkout}>
                          {isSchedulingFuture ? 'Set Schedule' : 'Log Workout'}
                      </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </TabsContent>
        <TabsContent value="ai-coach">
         <Card className="w-full">
            <CardContent className="p-6 text-center">
              <Bot className="mx-auto h-12 w-12 text-primary" />
              <h2 className="mt-4 text-2xl font-bold">A.I. Coach</h2>
              <p className="mt-2 text-muted-foreground">Get a personalized workout plan generated by our AI.</p>
              <Button asChild className="mt-6">
                <Link href="/create-workout">
                  <Plus className="mr-2" /> Create AI Workout
                </Link>
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

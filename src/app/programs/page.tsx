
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
import { Dumbbell, Bot, Sparkles, Heart, ArrowRight, ChevronDown, Calendar as CalendarIcon, Clock, Trash2, History, Plus } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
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
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';
import { Slider } from '@/components/ui/slider';
import { Calendar } from "@/components/ui/calendar"
import { cn } from "@/lib/utils"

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

type CustomWorkout = {
  id: string;
  title: string;
  routine: string;
}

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

  return (
    <div className="space-y-4">
       <Tabs defaultValue="workouts" className="space-y-4">
        <TabsList>
          <TabsTrigger value="workouts">Workouts</TabsTrigger>
          <TabsTrigger value="schedule">Log / Schedule</TabsTrigger>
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
                            <Button variant="ghost" size="icon" className="text-white hover:text-primary">
                                <Heart />
                            </Button>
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
                            <Button variant="ghost" size="icon" className="text-white hover:text-primary">
                                <Heart />
                            </Button>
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
            {customWorkouts.map((workout) => (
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
            ))}
          </div>
        </TabsContent>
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

    
    

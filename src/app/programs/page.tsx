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
import { useRouter, useSearchParams } from 'next/navigation';
import { programs } from '@/lib/workout-data';
import { Dumbbell, Bot, Sparkles, Heart, ArrowRight, ChevronDown, Calendar, Clock, Trash2, History, Plus } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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

  const [scheduledWorkouts, setScheduledWorkouts] = useState<
    ScheduledWorkout[]
  >([]);
  const [workoutHistory, setWorkoutHistory] = useState<Workout[]>([]);
  const [customWorkouts, setCustomWorkouts] = useState<CustomWorkout[]>([]);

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

  const handleClearHistory = () => {
    setWorkoutHistory([]);
    localStorage.removeItem('workoutHistory');
    toast({
      title: 'Workout History Cleared',
      description: 'All your past workouts have been deleted.',
    });
  };

  const handleStartProgram = (programId: string, programTitle: string) => {
    toast({
      title: 'Program Started!',
      description: `You have started the "${programTitle}" program.`,
    });
    router.push(`/active-workout?program=${programId}`);
  };
  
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

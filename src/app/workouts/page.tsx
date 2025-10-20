
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import {
  Activity,
  Flame,
  Plus,
  Target,
  Timer,
  TrendingUp,
  Zap,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Dashboard | StatStrike',
  description: 'Track your workout progress.',
};

const recentWorkouts = [
  { exercise: 'Heavy Bag', duration: '30 min', intensity: 'High', date: 'Today' },
  { exercise: 'Pad Work', duration: '45 min', intensity: 'Medium', date: 'Yesterday' },
  { exercise: 'Shadowboxing', duration: '20 min', intensity: 'Low', date: '2 days ago' },
];

const intensityVariant = {
  High: 'destructive',
  Medium: 'secondary',
  Low: 'outline',
} as const;

export default function WorkoutsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, Fighter!</h1>
          <p className="text-muted-foreground">Ready to push your limits today?</p>
        </div>
        <Button asChild>
          <Link href="/programs">
            <Zap className="mr-2" />
            Start Workout
          </Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Workouts</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Time (min)</CardTitle>
            <Timer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">75</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Calories</CardTitle>
            <Flame className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">450</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Target Hits</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">287</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-muted-foreground" />
              Weekly Progress
            </CardTitle>
            <CardDescription>Track your goals for this week</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span>Workouts</span>
                <span className="text-muted-foreground">4/6</span>
              </div>
              <Progress value={(4/6) * 100} />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span>Technique Score</span>
                <span className="text-muted-foreground">78%</span>
              </div>
              <Progress value={78} />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span>Endurance Level</span>
                <span className="text-muted-foreground">65%</span>
              </div>
              <Progress value={65} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Workouts</CardTitle>
            <CardDescription>Your latest training sessions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {recentWorkouts.map((workout) => (
              <div key={workout.exercise} className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">{workout.exercise}</p>
                  <p className="text-sm text-muted-foreground">{workout.date}</p>
                </div>
                <div className="text-right">
                   <p className="text-sm font-medium">{workout.duration}</p>
                   <Badge variant={intensityVariant[workout.intensity as keyof typeof intensityVariant]} className="mt-1">
                    {workout.intensity}
                  </Badge>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
       <Link href="/create-workout">
        <Button
          className="fixed bottom-10 right-10 h-16 w-16 rounded-full shadow-lg"
          size="icon"
        >
          <Plus className="h-8 w-8" />
        </Button>
      </Link>
    </div>
  );
}

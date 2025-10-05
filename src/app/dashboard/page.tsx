import type { Metadata } from 'next';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dumbbell, Flame, Timer } from 'lucide-react';
import { WorkoutChart } from '@/components/dashboard/workout-chart';

export const metadata: Metadata = {
  title: 'Dashboard | StatStrike',
  description: 'Track your workout progress.',
};

const recentWorkouts = [
  { exercise: 'Bench Press', details: '3 sets of 5 reps', date: 'Today' },
  { exercise: 'Squat', details: '5 sets of 5 reps', date: 'Yesterday' },
  { exercise: 'Deadlift', details: '1 set of 5 reps', date: '2 days ago' },
  { exercise: 'Overhead Press', details: '3 sets of 8 reps', date: '2 days ago' },
  { exercise: 'Pull-ups', details: '3 sets to failure', date: '4 days ago' },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Workouts</CardTitle>
            <Dumbbell className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">128</div>
            <p className="text-xs text-muted-foreground">+12 since last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Time Spent</CardTitle>
            <Timer className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">96 hours</div>
            <p className="text-xs text-muted-foreground">+8% from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Calories Burned</CardTitle>
            <Flame className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">24,530</div>
            <p className="text-xs text-muted-foreground">+15% from last month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Workout Volume</CardTitle>
            <CardDescription>Your workout volume over the last 6 months.</CardDescription>
          </CardHeader>
          <CardContent className="pl-2">
            <WorkoutChart />
          </CardContent>
        </Card>
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Recent Workouts</CardTitle>
            <CardDescription>
              A log of your most recent sessions.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Exercise</TableHead>
                  <TableHead className="text-right">Date</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentWorkouts.map((workout) => (
                  <TableRow key={workout.exercise}>
                    <TableCell>
                      <div className="font-medium">{workout.exercise}</div>
                      <div className="hidden text-sm text-muted-foreground md:inline">
                        {workout.details}
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <Badge variant="outline">{workout.date}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

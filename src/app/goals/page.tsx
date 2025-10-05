
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Plus, Target, Trash2 } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

export default function GoalsPage() {
  const goals = [
    {
      title: 'Run a 5k',
      category: 'Cardio',
      progress: 75,
      target: '5 km',
      current: '3.75 km',
      variant: 'primary',
    },
    {
      title: 'Bench Press 200lbs',
      category: 'Strength',
      progress: 92.5,
      target: '200 lbs',
      current: '185 lbs',
      variant: 'secondary',
    },
    {
      title: 'Complete 20 Workouts This Month',
      category: 'Consistency',
      progress: 85,
      target: '20 workouts',
      current: '17 workouts',
      variant: 'destructive',
    },
  ];

  const badgeVariants = {
    primary: 'bg-blue-500/20 text-blue-500 border-blue-500/50',
    secondary: 'bg-green-500/20 text-green-500 border-green-500/50',
    destructive: 'bg-red-500/20 text-red-500 border-red-500/50',
  } as const;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your Goals</h1>
          <p className="text-muted-foreground">
            Track and manage your fitness objectives.
          </p>
        </div>
        <Button>
          <Plus className="mr-2" />
          Add New Goal
        </Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {goals.map((goal, index) => (
          <Card key={index} className="flex flex-col">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg">{goal.title}</CardTitle>
                <Badge
                  variant="outline"
                  className={
                    badgeVariants[
                      goal.variant as keyof typeof badgeVariants
                    ]
                  }
                >
                  {goal.category}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="flex-1 space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Progress</span>
                  <span className="font-medium text-foreground">
                    {goal.progress}%
                  </span>
                </div>
                <Progress value={goal.progress} />
              </div>
              <div className="flex justify-between rounded-lg bg-muted/50 p-3 text-sm">
                <div className="text-center">
                  <p className="font-semibold">{goal.current}</p>
                  <p className="text-muted-foreground">Current</p>
                </div>
                <div className="text-center text-primary">
                  <p className="font-semibold">{goal.target}</p>
                  <p>Target</p>
                </div>
              </div>
            </CardContent>
            <CardFooter className="flex gap-2">
              <Button variant="outline" className="w-full">
                Update Progress
              </Button>
              <Button variant="ghost" size="icon">
                <Trash2 className="h-4 w-4" />
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      <Card className="flex flex-col items-center justify-center p-8 text-center border-2 border-dashed">
        <Target className="w-12 h-12 text-muted-foreground" />
        <h3 className="mt-4 text-xl font-semibold">Ready for a new challenge?</h3>
        <p className="mt-2 text-muted-foreground">Set a new goal to keep pushing your limits.</p>
        <Button className="mt-6">
          <Plus className="mr-2" />
          Set a New Goal
        </Button>
      </Card>
    </div>
  );
}


'use client';

import { useState } from 'react';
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

type Goal = {
  id: number;
  title: string;
  category: 'Cardio' | 'Strength' | 'Consistency';
  progress: number;
  target: string;
  current: string;
  variant: 'primary' | 'secondary' | 'destructive';
};

const initialGoals: Goal[] = [
    {
      id: 1,
      title: 'Run a 5k',
      category: 'Cardio',
      progress: 75,
      target: '5 km',
      current: '3.75 km',
      variant: 'primary',
    },
    {
      id: 2,
      title: 'Bench Press 200lbs',
      category: 'Strength',
      progress: 92.5,
      target: '200 lbs',
      current: '185 lbs',
      variant: 'secondary',
    },
    {
      id: 3,
      title: 'Complete 20 Workouts This Month',
      category: 'Consistency',
      progress: 85,
      target: '20 workouts',
      current: '17 workouts',
      variant: 'destructive',
    },
];

export default function GoalsPage() {
  const [goals, setGoals] = useState<Goal[]>(initialGoals);
  const [newGoalTitle, setNewGoalTitle] = useState('');
  const [newGoalCategory, setNewGoalCategory] = useState<'Cardio' | 'Strength' | 'Consistency' | ''>('');
  const [newGoalTarget, setNewGoalTarget] = useState('');
  const { toast } = useToast();

  const categoryMap = {
    Cardio: { variant: 'primary' },
    Strength: { variant: 'secondary' },
    Consistency: { variant: 'destructive' },
  } as const;

  const badgeVariants = {
    primary: 'bg-blue-500/20 text-blue-500 border-blue-500/50',
    secondary: 'bg-green-500/20 text-green-500 border-green-500/50',
    destructive: 'bg-red-500/20 text-red-500 border-red-500/50',
  } as const;

  const handleAddGoal = () => {
    if (!newGoalTitle || !newGoalCategory || !newGoalTarget) {
      toast({
        variant: 'destructive',
        title: 'Missing fields',
        description: 'Please fill out all fields to add a new goal.',
      });
      return;
    }

    const newGoal: Goal = {
      id: Date.now(),
      title: newGoalTitle,
      category: newGoalCategory,
      target: newGoalTarget,
      current: '0', // Initial current value
      progress: 0, // Initial progress
      variant: categoryMap[newGoalCategory].variant,
    };

    setGoals([newGoal, ...goals]);

    // Reset form
    setNewGoalTitle('');
    setNewGoalCategory('');
    setNewGoalTarget('');

    toast({
      title: 'Goal Added!',
      description: `Your new goal "${newGoalTitle}" has been set.`,
    });
  };

  const handleDeleteGoal = (goalId: number) => {
    setGoals(goals.filter(goal => goal.id !== goalId));
    toast({
        title: 'Goal Deleted',
        description: 'The goal has been removed from your list.',
    })
  };


  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Your Goals</h1>
          <p className="text-muted-foreground">
            Track and manage your fitness objectives.
          </p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2" />
              Add New Goal
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Set a New Goal</DialogTitle>
              <DialogDescription>
                What new challenge are you taking on?
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="goal-title" className="text-right">
                  Title
                </Label>
                <Input
                  id="goal-title"
                  value={newGoalTitle}
                  onChange={(e) => setNewGoalTitle(e.target.value)}
                  className="col-span-3"
                  placeholder="e.g., Run a 10k"
                />
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="goal-category" className="text-right">
                  Category
                </Label>
                <Select
                  onValueChange={(value: 'Cardio' | 'Strength' | 'Consistency') => setNewGoalCategory(value)}
                  value={newGoalCategory}
                >
                  <SelectTrigger id="goal-category" className="col-span-3">
                    <SelectValue placeholder="Select a category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Cardio">Cardio</SelectItem>
                    <SelectItem value="Strength">Strength</SelectItem>
                    <SelectItem value="Consistency">Consistency</SelectItem>
                  </SelectContent>
                </Select>
              </div>
               <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="goal-target" className="text-right">
                  Target
                </Label>
                <Input
                  id="goal-target"
                  value={newGoalTarget}
                  onChange={(e) => setNewGoalTarget(e.target.value)}
                  className="col-span-3"
                  placeholder="e.g., 10 km or 250 lbs"
                />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                 <Button type="button" onClick={handleAddGoal}>Create Goal</Button>
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {goals.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {goals.map((goal) => (
            <Card key={goal.id} className="flex flex-col">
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
                <Button variant="ghost" size="icon" onClick={() => handleDeleteGoal(goal.id)}>
                    <Trash2 className="h-4 w-4" />
                </Button>
                </CardFooter>
            </Card>
            ))}
        </div>
      ) : (
         <Card className="flex flex-col items-center justify-center p-8 text-center border-2 border-dashed">
            <Target className="w-12 h-12 text-muted-foreground" />
            <h3 className="mt-4 text-xl font-semibold">Ready for a new challenge?</h3>
            <p className="mt-2 text-muted-foreground">Set a new goal to keep pushing your limits.</p>
            <Dialog>
            <DialogTrigger asChild>
                <Button className="mt-6">
                <Plus className="mr-2" />
                Set a New Goal
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                <DialogTitle>Set a New Goal</DialogTitle>
                <DialogDescription>
                    What new challenge are you taking on?
                </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="goal-title" className="text-right">
                    Title
                    </Label>
                    <Input
                    id="goal-title"
                    value={newGoalTitle}
                    onChange={(e) => setNewGoalTitle(e.target.value)}
                    className="col-span-3"
                    placeholder="e.g., Run a 10k"
                    />
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="goal-category" className="text-right">
                    Category
                    </Label>
                    <Select
                    onValueChange={(value: 'Cardio' | 'Strength' | 'Consistency') => setNewGoalCategory(value)}
                    value={newGoalCategory}
                    >
                    <SelectTrigger id="goal-category" className="col-span-3">
                        <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="Cardio">Cardio</SelectItem>
                        <SelectItem value="Strength">Strength</SelectItem>
                        <SelectItem value="Consistency">Consistency</SelectItem>
                    </SelectContent>
                    </Select>
                </div>
                <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="goal-target" className="text-right">
                    Target
                    </Label>
                    <Input
                    id="goal-target"
                    value={newGoalTarget}
                    onChange={(e) => setNewGoalTarget(e.target.value)}
                    className="col-span-3"
                    placeholder="e.g., 10 km or 250 lbs"
                    />
                </div>
                </div>
                <DialogFooter>
                    <DialogClose asChild>
                        <Button type="button" onClick={handleAddGoal}>Create Goal</Button>
                    </DialogClose>
                </DialogFooter>
            </DialogContent>
            </Dialog>
        </Card>
      )}
    </div>
  );
}


'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { programs } from '@/lib/workout-data';

export default function ProgramsPage() {
  const { toast } = useToast();
  const router = useRouter();

  const handleStartProgram = (programId: string, programTitle: string) => {
    toast({
      title: 'Program Started!',
      description: `You have started the "${programTitle}" program.`,
    });
    router.push(`/active-workout?program=${programId}`);
  };

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Workout Programs</h1>
        <p className="text-muted-foreground">
          Find the perfect plan to achieve your fitness goals.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {programs.map((program) => (
          <Card key={program.id} className="flex flex-col overflow-hidden">
            {program.image && (
              <div className="relative h-48 w-full">
                <Image
                  src={program.image.imageUrl}
                  alt={program.image.description}
                  fill
                  className="object-cover"
                  data-ai-hint={program.image.imageHint}
                />
              </div>
            )}
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle>{program.title}</CardTitle>
                <Badge variant="secondary">{program.category}</Badge>
              </div>
              <CardDescription className="pt-2">{program.description}</CardDescription>
            </CardHeader>
            <CardFooter className="mt-auto">
              <Button
                className="w-full"
                onClick={() => handleStartProgram(program.id, program.title)}
              >
                Start Program
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

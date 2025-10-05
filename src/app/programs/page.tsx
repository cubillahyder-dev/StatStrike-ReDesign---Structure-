'use client';

import type { Metadata } from 'next';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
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

/*
export const metadata: Metadata = {
  title: 'Workout Programs | StatStrike',
  description: 'Browse and follow pre-designed workout programs.',
};
*/

const programs = [
  {
    title: 'Foundational Strength',
    description: 'A 12-week program to build a solid base of strength across your entire body.',
    category: 'Strength',
    image: PlaceHolderImages.find(img => img.id === 'program-strength'),
  },
  {
    title: 'Cardio Crusher',
    description: 'Improve your endurance and cardiovascular health with this 8-week running and HIIT plan.',
    category: 'Cardio',
    image: PlaceHolderImages.find(img => img.id === 'program-cardio'),
  },
  {
    title: 'Mindful Mobility',
    description: 'Increase your flexibility, reduce stress, and improve joint health with daily yoga and stretching.',
    category: 'Flexibility',
    image: PlaceHolderImages.find(img => img.id === 'program-flexibility'),
  },
];

export default function ProgramsPage() {
  const { toast } = useToast();

  const handleStartProgram = (programTitle: string) => {
    toast({
      title: 'Program Started!',
      description: `You have started the "${programTitle}" program.`,
    });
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
          <Card key={program.title} className="flex flex-col overflow-hidden">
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
                onClick={() => handleStartProgram(program.title)}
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

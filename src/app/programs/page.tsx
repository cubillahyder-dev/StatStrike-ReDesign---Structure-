

'use client';

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
} from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';
import { useRouter, useSearchParams } from 'next/navigation';
import { programs } from '@/lib/workout-data';
import { Dumbbell, Bot, Sparkles, Heart, ArrowRight, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { PlaceHolderImages } from '@/lib/placeholder-images';

const TABS = {
  WORKOUTS: { id: 'workouts', label: 'Workouts', icon: Dumbbell },
  AI_COACH: { id: 'ai-coach', label: 'A.I. Coach', icon: Bot },
  CUSTOM: { id: 'custom', label: 'Custom', icon: Sparkles },
} as const;

type TabId = keyof typeof TABS;


export default function ProgramsPage() {
  const { toast } = useToast();
  const router = useRouter();
  const searchParams = useSearchParams();
  const tab = searchParams.get('tab');

  const [activeTab, setActiveTab] = useState<TabId>('WORKOUTS');
  
  useEffect(() => {
    const tabId = (tab || 'workouts').toUpperCase().replace('-', '_') as TabId;
    if (TABS[tabId]) {
      setActiveTab(tabId);
    }
  }, [tab]);


  const handleStartProgram = (programId: string, programTitle: string) => {
    toast({
      title: 'Program Started!',
      description: `You have started the "${programTitle}" program.`,
    });
    router.push(`/active-workout?program=${programId}`);
  };
  
  const handleTabChange = (tabId: TabId) => {
    setActiveTab(tabId);
    router.push(`/programs?tab=${TABS[tabId].id}`);
  }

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

  const renderContent = () => {
    switch (activeTab) {
      case 'WORKOUTS':
        return (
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
          </div>
        );
      case 'AI_COACH':
        return (
          <Card className="w-full">
            <CardContent className="p-6 text-center">
              <Bot className="mx-auto h-12 w-12 text-primary" />
              <h2 className="mt-4 text-2xl font-bold">A.I. Coach</h2>
              <p className="mt-2 text-muted-foreground">Get a personalized workout plan generated by our AI.</p>
              <Button asChild className="mt-6">
                <Link href="/create-workout">Create AI Workout</Link>
              </Button>
            </CardContent>
          </Card>
        );
      case 'CUSTOM':
        return (
          <Card className="w-full">
            <CardContent className="p-6 text-center">
              <Sparkles className="mx-auto h-12 w-12 text-primary" />
              <h2 className="mt-4 text-2xl font-bold">Custom Workouts</h2>
              <p className="mt-2 text-muted-foreground">Create your own workout routines.</p>
              <Button variant="secondary" className="mt-6">Create Custom Workout</Button>
            </CardContent>
          </Card>
        );
      default:
        return null;
    }
  };
  
  const ActiveIcon = TABS[activeTab].icon;

  return (
    <div className="space-y-4">
      <div className="px-4">
        {renderContent()}
      </div>
    </div>
  );
}

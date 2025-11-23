
'use client';

import {
  BarChart2,
  Dumbbell,
  Users,
  Shield,
  Calendar,
  Settings,
  Trophy,
  User,
  LayoutGrid,
  Plus,
  Home,
  Activity,
  Target,
  BarChart,
  Bot,
  Sparkles,
  ChevronDown,
  MoreHorizontal,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useIsMobile } from '@/hooks/use-mobile';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import Image from 'next/image';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible';
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet';
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

const mainMenuItems = [
  { href: '/dashboard', label: 'Home', icon: Home },
];

const workoutMenuItems = [
    { href: '/create-workout', label: 'A.I. Coach', icon: Bot },
    { href: '/programs', label: 'Routines', icon: Dumbbell },
    { href: '/workouts', label: 'Stats', icon: BarChart },
    { href: '/goals', label: 'Goals', icon: Target },
];


const profileMenuItems = [
    { href: '/profile', label: 'Profile', icon: User },
    { href: '/achievements', label: 'Achievements', icon: Trophy },
]

const mobileMenuItems = [
  { href: '/dashboard', label: 'Home', icon: Home },
  { href: '/programs', label: 'Workout', icon: Dumbbell },
  { href: '/create-workout', label: 'A.I. Coach', icon: Bot },
  { href: '/profile', label: 'Profile', icon: User },
];

function MainNavLinks({ isMobile = false }: { isMobile?: boolean }) {
  const pathname = usePathname();
  const isWorkoutSection = pathname.startsWith('/programs') || pathname.startsWith('/workouts') || pathname.startsWith('/goals') || pathname.startsWith('/create-workout');
  const [isWorkoutOpen, setIsWorkoutOpen] = useState(isWorkoutSection);
  const [isProfileOpen, setIsProfileOpen] = useState(pathname.startsWith('/profile') || pathname.startsWith('/achievements'));

  useEffect(() => {
    const isWorkout = pathname.startsWith('/programs') || pathname.startsWith('/workouts') || pathname.startsWith('/goals') || pathname.startsWith('/create-workout');
    setIsWorkoutOpen(isWorkout);
    const isProfile = pathname.startsWith('/profile') || pathname.startsWith('/achievements');
    setIsProfileOpen(isProfile);
  }, [pathname]);

  const buttonClass = isMobile 
    ? "w-full justify-start text-base data-[active=true]:bg-accent data-[active=true]:text-accent-foreground" 
    : "w-full justify-start data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground";

  const subButtonClass = isMobile
    ? "h-10 w-full justify-start text-base data-[active=true]:bg-accent data-[active=true]:text-accent-foreground"
    : "h-8 w-full justify-start data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground";


  return (
    <div className={cn("flex flex-1 flex-col overflow-auto p-2", isMobile && "p-4")}>
      <div className="relative flex w-full min-w-0 flex-col">
         {isMobile && (
          <div className="flex h-16 items-center px-2">
            <Link href="/" className="flex items-center gap-2 font-semibold">
              <h1 className="text-xl font-bold">
                StatStrike
              </h1>
            </Link>
          </div>
        )}
        <div
          className="flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-muted-foreground"
        >
          MAIN
        </div>
        <div className="flex w-full min-w-0 flex-col gap-1">
          {mainMenuItems.map((item) => (
            <div key={item.href} className="group/menu-item relative">
              <Link href={item.href} passHref>
                <Button
                  variant="ghost"
                  data-active={pathname === item.href}
                  className={buttonClass}
                  as="a"
                >
                  <item.icon className="mr-2 h-5 w-5" />
                  <span>{item.label}</span>
                </Button>
              </Link>
            </div>
          ))}
          <Collapsible open={isWorkoutOpen} onOpenChange={setIsWorkoutOpen}>
            <div className="group/menu-item relative">
                <CollapsibleTrigger asChild>
                    <Button
                    variant="ghost"
                    data-active={isWorkoutOpen}
                    className={buttonClass}
                    >
                    <Dumbbell className="mr-2 h-5 w-5" />
                    <span>Workout</span>
                    <div className="ml-auto">
                        <ChevronDown
                            className={cn(
                            'h-4 w-4 shrink-0 transition-transform',
                            isWorkoutOpen && 'rotate-180'
                            )}
                        />
                    </div>
                    </Button>
                </CollapsibleTrigger>
            </div>
            <CollapsibleContent className="space-y-1 py-1 pl-7">
              {workoutMenuItems.map(item => (
                 <Link key={item.href} href={item.href} passHref>
                    <Button
                    variant="ghost"
                    data-active={pathname.startsWith(item.href)}
                    className={subButtonClass}
                    as="a"
                    >
                    <item.icon className="mr-2 h-4 w-4" />
                    <span>{item.label}</span>
                    </Button>
              </Link>
              ))}
            </CollapsibleContent>
          </Collapsible>
           <Collapsible open={isProfileOpen} onOpenChange={setIsProfileOpen}>
            <div className="group/menu-item relative">
                <CollapsibleTrigger asChild>
                    <Button
                    variant="ghost"
                    data-active={isProfileOpen}
                    className={buttonClass}
                    >
                    <User className="mr-2 h-5 w-5" />
                    <span>Profile</span>
                    <div className="ml-auto">
                        <ChevronDown
                            className={cn(
                            'h-4 w-4 shrink-0 transition-transform',
                            isProfileOpen && 'rotate-180'
                            )}
                        />
                    </div>
                    </Button>
                </CollapsibleTrigger>
            </div>
            <CollapsibleContent className="space-y-1 py-1 pl-7">
              {profileMenuItems.map(item => (
                 <Link key={item.href} href={item.href} passHref>
                    <Button
                    variant="ghost"
                    data-active={pathname.startsWith(item.href)}
                    className={subButtonClass}
                    as="a"
                    >
                    <item.icon className="mr-2 h-4 w-4" />
                    <span>{item.label}</span>
                    </Button>
              </Link>
              ))}
            </CollapsibleContent>
          </Collapsible>
        </div>
      </div>
    </div>
  );
}


export function MainNav() {
  const pathname = usePathname();
  const isMobile = useIsMobile();
  
  if (isMobile) {
    return (
      <div className="fixed bottom-0 left-0 z-50 h-20 w-full border-t bg-card">
        <div className="mx-auto grid h-full max-w-lg grid-cols-5">
          {mobileMenuItems.map((item) => {
            const isActive = item.href === '/dashboard' ? pathname === item.href : pathname.startsWith(item.href);
            return (
              <Link
                href={item.href}
                key={item.href}
                className="group inline-flex flex-col items-center justify-center px-5 hover:bg-muted/50"
              >
                <item.icon
                  className={`mb-1 h-6 w-6 ${
                    isActive
                      ? 'text-primary'
                      : 'text-gray-500 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-white'
                  }`}
                />
                <span
                  className={`text-xs ${
                    isActive
                      ? 'text-primary'
                      : 'text-gray-500 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-white'
                  }`}
                >
                  {item.label}
                </span>
              </Link>
            )
          })}
          <Sheet>
            <SheetTrigger asChild>
                <button className="group inline-flex flex-col items-center justify-center px-5 hover:bg-muted/50">
                    <MoreHorizontal
                    className="mb-1 h-6 w-6 text-gray-500 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-white"
                    />
                    <span className="text-xs text-gray-500 group-hover:text-gray-900 dark:text-gray-400 dark:group-hover:text-white">More</span>
                </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-3/4 p-0">
                <MainNavLinks isMobile={true} />
            </SheetContent>
          </Sheet>
        </div>
      </div>
    );
  }

  return <MainNavLinks />;
}

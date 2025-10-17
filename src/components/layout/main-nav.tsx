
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
import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { Separator } from '@/components/ui/separator';

const mainMenuItems = [
  { href: '/dashboard', label: 'Home', icon: Home },
  { href: '/schedule', label: 'Schedule', icon: Calendar },
  { href: '/workouts', label: 'Stats', icon: BarChart },
  { href: '/community', label: 'Community', icon: Users },
  { href: '/profile', label: 'Profile', icon: User },
];

const trainingMenuItems = [
  { href: '/achievements', label: 'Achievements', icon: Trophy },
  { href: '/goals', label: 'Goals', icon: Target },
];

const mobileMenuItems = [
  { href: '/dashboard', label: 'Home', icon: Home },
  { href: '/programs', label: 'Routines', icon: Dumbbell },
  { href: '/schedule', label: 'Schedule', icon: Calendar },
  { href: '/community', label: 'Community', icon: Users },
  { href: '/profile', label: 'Profile', icon: User },
];

export function MainNav() {
  const pathname = usePathname();
  const searchParams = usePathname();
  const isMobile = useIsMobile();
  const [isRoutinesOpen, setIsRoutinesOpen] = useState(pathname.startsWith('/programs'));

  useEffect(() => {
    setIsRoutinesOpen(pathname.startsWith('/programs'));
  }, [pathname]);

  if (isMobile) {
    return (
      <div className="fixed bottom-0 left-0 z-50 h-20 w-full border-t bg-card">
        <div className="mx-auto grid h-full grid-cols-5">
          {mobileMenuItems.map((item) => (
            <Link
              href={item.href}
              key={item.href}
              className="group inline-flex flex-col items-center justify-center px-5 hover:bg-muted/50"
            >
              <item.icon
                className={`mb-1 h-6 w-6 ${
                  pathname === item.href || (item.href === '/programs' && pathname.startsWith('/active-workout'))
                    ? 'text-primary'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              />
              <span
                className={`text-xs ${
                  pathname === item.href || (item.href === '/programs' && pathname.startsWith('/active-workout'))
                    ? 'text-primary'
                    : 'text-gray-500 dark:text-gray-400'
                }`}
              >
                {item.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-1 flex-col overflow-auto p-2">
      <div className="relative flex w-full min-w-0 flex-col p-2">
        <div
          className="flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-sidebar-foreground/70"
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
                  className="w-full justify-start data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground"
                  as="a"
                >
                  <item.icon className="mr-2 h-5 w-5" />
                  <span>{item.label}</span>
                </Button>
              </Link>
            </div>
          ))}
          <Collapsible open={isRoutinesOpen} onOpenChange={setIsRoutinesOpen}>
            <div className="group/menu-item relative">
              <Link href="/programs?tab=workouts" passHref>
                <Button
                  variant="ghost"
                  data-active={pathname.startsWith('/programs')}
                  className="w-full justify-start data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground"
                  as="a"
                >
                  <Dumbbell className="mr-2 h-5 w-5" />
                  <span>Routines</span>
                  <CollapsibleTrigger asChild>
                    <div className="ml-auto">
                      <ChevronDown
                        className={cn(
                          'h-4 w-4 shrink-0 transition-transform',
                          isRoutinesOpen && 'rotate-180'
                        )}
                      />
                    </div>
                  </CollapsibleTrigger>
                </Button>
              </Link>
            </div>
            <CollapsibleContent className="space-y-1 py-1 pl-7">
              <Link href="/programs?tab=workouts" passHref>
                <Button
                  variant="ghost"
                  data-active={
                    pathname === '/programs' &&
                    (searchParams.includes('workouts') ||
                      (!searchParams.includes('ai-coach') && !searchParams.includes('custom')))
                  }
                  className="h-8 w-full justify-start data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground"
                  as="a"
                >
                  <Dumbbell className="mr-2 h-4 w-4" />
                  <span>Workouts</span>
                </Button>
              </Link>
              <Link href="/programs?tab=ai-coach" passHref>
                <Button
                  variant="ghost"
                  data-active={pathname === '/programs' && searchParams.includes('ai-coach')}
                  className="h-8 w-full justify-start data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground"
                  as="a"
                >
                  <Bot className="mr-2 h-4 w-4" />
                  <span>A.I. Coach</span>
                </Button>
              </Link>
              <Link href="/programs?tab=custom" passHref>
                <Button
                  variant="ghost"
                  data-active={pathname === '/programs' && searchParams.includes('custom')}
                  className="h-8 w-full justify-start data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground"
                  as="a"
                >
                  <Sparkles className="mr-2 h-4 w-4" />
                  <span>Custom</span>
                </Button>
              </Link>
            </CollapsibleContent>
          </Collapsible>
        </div>
      </div>
      <Separator className="mx-2 my-1 w-auto bg-sidebar-border" />
       <div className="relative flex w-full min-w-0 flex-col p-2">
         <div
          className="flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-sidebar-foreground/70"
        >
          TRAINING
        </div>
        <div className="flex w-full min-w-0 flex-col gap-1">
          {trainingMenuItems.map((item) => (
            <div key={item.href} className="group/menu-item relative">
              <Link href={item.href} passHref>
                <Button
                  variant="ghost"
                  data-active={pathname === item.href}
                  className="w-full justify-start data-[active=true]:bg-sidebar-accent data-[active=true]:text-sidebar-accent-foreground"
                  as="a"
                >
                  <item.icon className="mr-2 h-5 w-5" />
                  <span>{item.label}</span>
                </Button>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

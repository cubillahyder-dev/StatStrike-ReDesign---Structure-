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
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarSeparator,
} from '@/components/ui/sidebar';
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


const mainMenuItems = [
  { href: '/dashboard', label: 'Home', icon: Home },
  // { href: '/programs', label: 'Routines', icon: Dumbbell },
  { href: '/schedule', label: 'Schedule', icon: Calendar },
  { href: '/workouts', label: 'Stats', icon: BarChart },
  { href: '/profile', label: 'Profile', icon: User },
];

const trainingMenuItems = [
  { href: '/achievements', label: 'Achievements', icon: Trophy },
  { href: '/goals', label: 'Goals', icon: Target },
]

const mobileMenuItems = [
    { href: '/dashboard', label: 'Home', icon: Home },
    { href: '/programs', label: 'Routines', icon: Dumbbell },
    { href: '/schedule', label: 'Schedule', icon: Calendar },
    { href: '/workouts', label: 'Stats', icon: BarChart },
    { href: '/profile', label: 'Profile', icon: User },
]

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
        <div className="fixed bottom-0 left-0 z-50 w-full h-20 bg-card border-t">
            <div className="grid h-full grid-cols-5 mx-auto">
                {mobileMenuItems.map((item) => (
                    <Link href={item.href} key={item.href} className="inline-flex flex-col items-center justify-center px-5 hover:bg-muted/50 group">
                        <item.icon className={`w-6 h-6 mb-1 ${pathname === item.href || (item.href === '/programs' && pathname.startsWith('/active-workout')) ? 'text-primary' : 'text-gray-500 dark:text-gray-400'}`} />
                        <span className={`text-xs ${pathname === item.href || (item.href === '/programs' && pathname.startsWith('/active-workout')) ? 'text-primary' : 'text-gray-500 dark:text-gray-400'}`}>
                            {item.label}
                        </span>
                    </Link>
                ))}
            </div>
        </div>
    )
  }

  return (
    <div className="flex flex-col flex-1 overflow-auto p-2">
      <SidebarGroup>
        <SidebarGroupLabel>MAIN</SidebarGroupLabel>
        <SidebarMenu>
          {mainMenuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  className="w-full justify-start"
                  as="a"
                >
                  <item.icon className="mr-2 h-5 w-5" />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
           <Collapsible open={isRoutinesOpen} onOpenChange={setIsRoutinesOpen}>
                <SidebarMenuItem>
                    <Link href="/programs?tab=workouts" passHref>
                        <SidebarMenuButton
                            isActive={pathname.startsWith('/programs')}
                            className="w-full justify-start"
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
                        </SidebarMenuButton>
                    </Link>
                </SidebarMenuItem>
                <CollapsibleContent className="space-y-1 py-1 pl-7">
                  <Link href="/programs?tab=workouts" passHref>
                     <SidebarMenuButton
                        isActive={pathname === '/programs' && (searchParams.includes('workouts') || !searchParams.includes('ai-coach') && !searchParams.includes('custom'))}
                        className="w-full justify-start h-8"
                        variant="ghost"
                        as="a"
                      >
                       <Dumbbell className="mr-2 h-4 w-4" />
                       <span>Workouts</span>
                     </SidebarMenuButton>
                  </Link>
                   <Link href="/programs?tab=ai-coach" passHref>
                     <SidebarMenuButton
                        isActive={pathname === '/programs' && searchParams.includes('ai-coach')}
                        className="w-full justify-start h-8"
                        variant="ghost"
                        as="a"
                      >
                       <Bot className="mr-2 h-4 w-4" />
                       <span>A.I. Coach</span>
                     </SidebarMenuButton>
                  </Link>
                   <Link href="/programs?tab=custom" passHref>
                     <SidebarMenuButton
                        isActive={pathname === '/programs' && searchParams.includes('custom')}
                        className="w-full justify-start h-8"
                        variant="ghost"
                        as="a"
                      >
                       <Sparkles className="mr-2 h-4 w-4" />
                       <span>Custom</span>
                     </SidebarMenuButton>
                  </Link>
                </CollapsibleContent>
              </Collapsible>
        </SidebarMenu>
      </SidebarGroup>
      <SidebarSeparator />
      <SidebarGroup>
        <SidebarGroupLabel>TRAINING</SidebarGroupLabel>
        <SidebarMenu>
          {trainingMenuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} passHref>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  className="w-full justify-start"
                  as="a"
                >
                  <item.icon className="mr-2 h-5 w-5" />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroup>
    </div>
  );
}

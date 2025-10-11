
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

const mainMenuItems = [
  { href: '/dashboard', label: 'Home', icon: Home },
  { href: '/programs', label: 'Routines', icon: Dumbbell },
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
  const isMobile = useIsMobile();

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

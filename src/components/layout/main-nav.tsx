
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

const mainMenuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: Home },
  { href: '/programs', label: 'Programs', icon: LayoutGrid },
  { href: '/profile', label: 'Profile', icon: User },
  { href: '/workouts', label: 'Workout Log', icon: Activity },
];

const trainingMenuItems = [
  { href: '/schedule', label: 'Schedule', icon: Calendar },
  { href: '/achievements', label: 'Achievements', icon: Trophy },
  { href: '/goals', label: 'Goals', icon: Target },
]

const mobileMenuItems = [
    { href: '/dashboard', label: 'Dashboard', icon: BarChart2 },
    { href: '/programs', label: 'Programs', icon: LayoutGrid },
    { href: '/community', label: 'Community', icon: Users },
    { href: '/profile', label: 'Profile', icon: User },
]

export function MainNav() {
  const pathname = usePathname();
  const isMobile = useIsMobile();

  if (isMobile) {
    return (
        <div className="fixed bottom-0 left-0 z-50 w-full h-16 bg-background border-t">
            <div className="grid h-full max-w-lg grid-cols-5 mx-auto font-medium">
                {mobileMenuItems.map((item) => (
                    <Link href={item.href} key={item.href} className="inline-flex flex-col items-center justify-center px-5 hover:bg-gray-50 dark:hover:bg-gray-800 group">
                        <item.icon className={`w-5 h-5 mb-1 ${pathname === item.href ? 'text-primary' : 'text-gray-500 dark:text-gray-400'}`} />
                        <span className={`text-xs ${pathname === item.href ? 'text-primary' : 'text-gray-500 dark:text-gray-400'}`}>
                            {item.label}
                        </span>
                    </Link>
                ))}
                 <div className="flex items-center justify-center">
                    <Button asChild className="absolute -top-6 w-14 h-14 rounded-full shadow-lg" size="icon">
                        <Link href="/create-workout">
                            <Plus className="w-8 h-8" />
                        </Link>
                    </Button>
                </div>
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
                  {item.badge && <Badge variant="destructive" className="ml-auto bg-red-500/20 text-red-500 border border-red-500/50">{item.badge}</Badge>}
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

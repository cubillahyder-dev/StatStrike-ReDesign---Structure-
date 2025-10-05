'use client';

import {
  BarChart2,
  Dumbbell,
  Shield,
  Calendar,
  Settings,
  Trophy,
  User,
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

const mainMenuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: BarChart2 },
  { href: '/profile', label: 'Profile', icon: User },
  { href: '/workouts', label: 'Workout', icon: Dumbbell, live: true },
];

const trainingMenuItems = [
  { href: '/schedule', label: 'Schedule', icon: Calendar },
  { href: '/achievements', label: 'Achievements', icon: Trophy },
  { href: '/goals', label: 'Goals', icon: Shield },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <div className="flex flex-col flex-1 overflow-auto p-2">
      <SidebarGroup>
        <SidebarGroupLabel>MAIN</SidebarGroupLabel>
        <SidebarMenu>
          {mainMenuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <Link href={item.href} className="w-full">
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  className="w-full justify-start"
                >
                  <item.icon className="mr-2 h-5 w-5" />
                  <span>{item.label}</span>
                  {item.live && (
                     <span className="ml-auto text-xs font-semibold text-destructive">Live</span>
                  )}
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
               <Link href="#" className="w-full">
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  className="w-full justify-start"
                  disabled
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
      <SidebarGroup className="mt-auto">
         <SidebarMenu>
            <SidebarMenuItem>
                <Link href="#" className="w-full">
                    <SidebarMenuButton className="w-full justify-start" disabled>
                        <Settings className="mr-2 h-5 w-5" />
                        <span>Settings</span>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
         </SidebarMenu>
      </SidebarGroup>
    </div>
  );
}

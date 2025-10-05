'use client';

import {
  BarChart2,
  Dumbbell,
  BookOpen,
  Users,
  PlusSquare,
  Sparkles,
  PlayCircle,
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { cn } from '@/lib/utils';

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: BarChart2 },
  { href: '/workouts', label: 'Workouts', icon: Dumbbell },
  { href: '/programs', label: 'Programs', icon: BookOpen },
  { href: '/community', label: 'Community', icon: Users },
  { href: '/create-workout', label: 'Create Workout', icon: Sparkles },
  { href: '/active-workout', label: 'Active Workout', icon: PlayCircle },
];

export function MainNav() {
  const pathname = usePathname();

  return (
    <div className="flex-1 overflow-auto p-4">
      <SidebarMenu>
        {menuItems.map((item) => (
          <SidebarMenuItem key={item.href}>
            <Link href={item.href} legacyBehavior passHref>
              <SidebarMenuButton
                isActive={pathname.startsWith(item.href)}
                className="justify-start"
              >
                <item.icon className="mr-2 h-5 w-5" />
                <span>{item.label}</span>
              </SidebarMenuButton>
            </Link>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </div>
  );
}

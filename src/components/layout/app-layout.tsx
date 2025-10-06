'use client';
import { SidebarProvider, Sidebar, SidebarInset, SidebarTrigger, SidebarFooter, SidebarHeader, SidebarSeparator } from '@/components/ui/sidebar';
import { MainNav } from './main-nav';
import { UserNav } from './user-nav';
import { Button } from '@/components/ui/button';
import { LogOut, PanelLeft, Settings, X } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useWorkoutReminder } from '@/hooks/use-workout-reminder';
import { SidebarMenu, SidebarMenuItem, SidebarMenuButton } from '@/components/ui/sidebar';
import Link from 'next/link';
import { usePathname } from 'next/navigation';


export default function AppLayout({ children }: { children: React.ReactNode }) {
  useWorkoutReminder();
  const pathname = usePathname();

  // Do not render the sidebar on the login or signup pages
  if (pathname === '/login' || pathname === '/signup') {
    return <main>{children}</main>;
  }

  return (
    <SidebarProvider>
      <Sidebar variant="inset" collapsible="icon">
        <div className="flex h-full flex-col">
           <SidebarHeader className="flex items-center justify-between border-b border-sidebar-border p-4">
            <h1 className="text-xl font-bold text-sidebar-foreground group-data-[state=collapsed]:hidden">
              StatStrike
            </h1>
            <div className="flex items-center">
              <div className="group-data-[state=expanded]:hidden">
                <SidebarTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <PanelLeft className="h-5 w-5" />
                  </Button>
                </SidebarTrigger>
              </div>
              <div className="group-data-[state=collapsed]:hidden">
                <SidebarTrigger asChild>
                  <Button variant="ghost" size="icon">
                    <X className="h-5 w-5" />
                  </Button>
                </SidebarTrigger>
              </div>
            </div>
          </SidebarHeader>

          <MainNav />
          
           <SidebarFooter className="mt-auto flex flex-col gap-2 p-2">
            <SidebarMenu>
                <SidebarMenuItem>
                    <Link href="/settings" passHref>
                        <SidebarMenuButton as="a" className="w-full justify-start">
                            <Settings className="mr-2 h-5 w-5" />
                            <span>Settings</span>
                        </SidebarMenuButton>
                    </Link>
                </SidebarMenuItem>
            </SidebarMenu>
            <SidebarSeparator />
             <div className="flex items-center gap-3 rounded-md p-2 text-sm font-medium">
                <div className="relative">
                  <Avatar className="h-10 w-10 border-2 border-primary">
                      <AvatarImage src="https://picsum.photos/seed/user-avatar/40/40" alt="John Doe" />
                      <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-yellow-400 ring-2 ring-sidebar" />
                </div>
                <div className="flex flex-col overflow-hidden group-data-[collapsible=icon]:hidden">
                    <span className="truncate text-sm font-medium">John Doe</span>
                    <span className="truncate text-xs text-muted-foreground">Pro Member</span>
                </div>
                 <Link href="/login" passHref>
                    <Button variant="ghost" size="icon" className="ml-auto group-data-[collapsible=icon]:hidden">
                        <LogOut className="h-5 w-5" />
                    </Button>
                </Link>
            </div>
          </SidebarFooter>
        </div>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
          <div className="md:hidden">
            <SidebarTrigger asChild>
              <Button variant="ghost" size="icon">
                <PanelLeft />
              </Button>
            </SidebarTrigger>
          </div>
           <div className="ml-auto flex items-center gap-4">
            <UserNav />
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}

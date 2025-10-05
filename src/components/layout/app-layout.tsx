'use client';
import { SidebarProvider, Sidebar, SidebarInset, SidebarTrigger, SidebarFooter } from '@/components/ui/sidebar';
import { MainNav } from './main-nav';
import { UserNav } from './user-nav';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useWorkoutReminder } from '@/hooks/use-workout-reminder';


export default function AppLayout({ children }: { children: React.ReactNode }) {
  useWorkoutReminder();
  return (
    <SidebarProvider>
      <Sidebar variant="inset" collapsible="icon">
        <div className="flex h-full flex-col">
          <div className="flex h-16 flex-col justify-center p-4">
            <h1 className="text-xl font-bold">StatStrike</h1>
            <p className="text-sm text-muted-foreground">Training Tracker</p>
          </div>
          <MainNav />
           <SidebarFooter className="mt-auto flex flex-col gap-2 p-2">
             <div className="flex items-center gap-2 rounded-md p-2 text-sm font-medium">
                <Avatar className="h-9 w-9 border-2 border-primary">
                    <AvatarImage src="https://picsum.photos/seed/user-avatar/40/40" alt="@ur.hades_" />
                    <AvatarFallback>JD</AvatarFallback>
                </Avatar>
                <div className="flex flex-col overflow-hidden">
                    <span className="truncate text-sm font-medium">ur.hades_</span>
                    <span className="truncate text-xs text-muted-foreground">Pro Member</span>
                </div>
            </div>
            <Button variant="ghost" className="w-full justify-start text-destructive hover:text-destructive">
              <LogOut className="mr-2 h-4 w-4" />
              <span>Logout</span>
            </Button>
          </SidebarFooter>
        </div>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
          <SidebarTrigger className="md:hidden" />
          <div className="flex items-center gap-4 ml-auto">
            <UserNav />
          </div>
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}

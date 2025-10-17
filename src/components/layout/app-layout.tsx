
'use client';
import { MainNav } from './main-nav';
import { UserNav } from './user-nav';
import { Button } from '@/components/ui/button';
import { LogOut, Settings } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useWorkoutReminder } from '@/hooks/use-workout-reminder';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useIsMobile } from '@/hooks/use-mobile';
import { Separator } from '@/components/ui/separator';

export default function AppLayout({ children }: { children: React.ReactNode }) {
  useWorkoutReminder();
  const pathname = usePathname();
  const isMobile = useIsMobile();

  // Do not render the layout on the login or signup pages
  if (pathname === '/login' || pathname === '/signup') {
    return <main className="bg-background">{children}</main>;
  }
  
  if (isMobile) {
     return (
      <div className="flex min-h-screen w-full flex-col">
        <main className="flex-1 p-4 sm:p-6 mb-20 md:mb-0">{children}</main>
        <MainNav />
      </div>
    );
  }

  return (
      <div className="flex min-h-screen w-full">
         <div className="sticky top-0 hidden h-screen border-r bg-sidebar md:flex md:flex-col w-[280px]">
            <div className="flex h-full max-h-screen flex-col gap-2">
                 <div className="flex h-16 items-center border-b px-6">
                    <Link href="/" className="flex items-center gap-2 font-semibold">
                      <h1 className="text-xl font-bold text-sidebar-foreground">
                        StatStrike
                      </h1>
                    </Link>
                </div>
                <div className="flex-1 overflow-auto py-2">
                    <MainNav />
                </div>
                <div className="mt-auto flex flex-col gap-2 p-4">
                  <div className="flex flex-col gap-1">
                      <Link href="/settings" passHref>
                          <Button as="a" variant="ghost" className="w-full justify-start">
                              <Settings className="mr-2 h-5 w-5" />
                              <span>Settings</span>
                          </Button>
                      </Link>
                  </div>
                  <Separator className="my-1 bg-sidebar-border" />
                   <div className="flex items-center gap-3 rounded-md p-2 text-sm font-medium">
                      <div className="relative">
                        <Avatar className="h-10 w-10 border-2 border-primary">
                            <AvatarImage src="https://picsum.photos/seed/user-avatar/40/40" alt="John Doe" />
                            <AvatarFallback>JD</AvatarFallback>
                        </Avatar>
                        <span className="absolute bottom-0 right-0 block h-2.5 w-2.5 rounded-full bg-yellow-400 ring-2 ring-sidebar" />
                      </div>
                      <div className="flex flex-col overflow-hidden">
                          <span className="truncate text-sm font-medium">John Doe</span>
                          <span className="truncate text-xs text-muted-foreground">Pro Member</span>
                      </div>
                       <Link href="/login" passHref>
                          <Button variant="ghost" size="icon" className="ml-auto">
                              <LogOut className="h-5 w-5" />
                          </Button>
                      </Link>
                  </div>
                </div>
            </div>
        </div>
        <div className="flex flex-col flex-1 overflow-auto">
             <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-6 backdrop-blur-sm">
                <div className="flex-1">
                    {/* Header content can go here if needed */}
                </div>
                <UserNav />
            </header>
            <main className="flex-1 p-4 sm:p-6">{children}</main>
        </div>
      </div>
  );
}



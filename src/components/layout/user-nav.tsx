'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';

export function UserNav() {
  return (
    <div className="flex items-center gap-2">
      <Avatar className="h-9 w-9 border-2 border-primary">
        <AvatarImage src="https://picsum.photos/seed/user-avatar/40/40" alt="@ur.hades_" />
        <AvatarFallback>JD</AvatarFallback>
      </Avatar>
       <div className="flex flex-col">
        <span className="text-sm font-medium">ur.hades_</span>
        <span className="text-xs text-muted-foreground">Intermediate Level</span>
      </div>
    </div>
  );
}

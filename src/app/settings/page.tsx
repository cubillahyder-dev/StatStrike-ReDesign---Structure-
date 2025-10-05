
import type { Metadata } from 'next';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { KeyRound, LogOut } from 'lucide-react';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';
import { ChevronRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Settings | StatStrike',
  description: 'Manage your account settings.',
};

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
      <Card className="max-w-2xl border-0 shadow-none sm:border sm:shadow-sm">
        <CardContent className="p-0">
          <div className="space-y-1">
            <Link href="/profile" className="block hover:bg-muted/50 rounded-t-lg">
              <div className="flex items-center justify-between p-6">
                <div>
                  <h2 className="font-semibold">Edit Profile</h2>
                  <p className="text-sm text-muted-foreground">
                    Update your personal information.
                  </p>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </div>
            </Link>

            <Separator className="mx-6 w-auto" />

            <div className="flex items-center justify-between p-6">
              <div>
                <h2 className="font-semibold">Change Password</h2>
                <p className="text-sm text-muted-foreground">
                  Update your account password.
                </p>
              </div>
              <Button variant="outline">
                <KeyRound className="mr-2 h-4 w-4" />
                Change
              </Button>
            </div>
            
            <Separator className="mx-6 w-auto" />

            <Link href="/subscriptions" className="block hover:bg-muted/50">
               <div className="flex items-center justify-between p-6">
                <div>
                  <h2 className="font-semibold">Subscription</h2>
                  <p className="text-sm text-muted-foreground">
                    Manage your subscription and billing details.
                  </p>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground" />
              </div>
            </Link>
            
            <Separator className="mx-6 w-auto" />

            <div className="flex items-center justify-between p-6 rounded-b-lg">
              <div>
                <h2 className="font-semibold">Logout</h2>
                <p className="text-sm text-muted-foreground">
                  Sign out of your account.
                </p>
              </div>
              <Button variant="destructive">
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

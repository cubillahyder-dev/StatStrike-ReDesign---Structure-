
import type { Metadata } from 'next';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { CreditCard, LogOut, KeyRound, User, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { Separator } from '@/components/ui/separator';

export const metadata: Metadata = {
  title: 'Settings | StatStrike',
  description: 'Manage your account settings.',
};

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
      <Card className="max-w-2xl">
        <CardContent className="p-0">
          <div className="divide-y divide-border/50">
            <Link href="/profile" className="block hover:bg-muted/50">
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

            <div className="flex items-center justify-between p-6">
              <div>
                <h2 className="font-semibold">Change Password</h2>
                <p className="text-sm text-muted-foreground">
                  Update your account password.
                </p>
              </div>
              <Button variant="outline">
                <KeyRound className="mr-2" />
                Change
              </Button>
            </div>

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

            <div className="flex items-center justify-between p-6">
              <div>
                <h2 className="font-semibold">Logout</h2>
                <p className="text-sm text-muted-foreground">
                  Sign out of your account.
                </p>
              </div>
              <Button variant="destructive">
                <LogOut className="mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Checkbox } from '@/components/ui/checkbox';

export const metadata: Metadata = {
  title: 'Login | StatStrike',
  description: 'Login to your StatStrike account.',
};

export default function LoginPage() {
  const loginImage = PlaceHolderImages.find(img => img.id === 'login-image');

  return (
    <div className="relative w-full min-h-screen lg:grid lg:grid-cols-2">
      <div className="absolute inset-0 lg:relative lg:block">
        {loginImage && (
          <Image
            src={loginImage.imageUrl}
            alt={loginImage.description}
            fill
            className="object-cover brightness-60 lg:brightness-100 dark:lg:brightness-[0.2] dark:lg:grayscale"
            data-ai-hint={loginImage.imageHint}
          />
        )}
      </div>
      <div className="relative z-10 flex min-h-screen items-center justify-center py-12 lg:bg-transparent">
        <div className="mx-auto grid w-[350px] gap-6">
          <Card className="bg-card/80 backdrop-blur-sm lg:bg-card lg:backdrop-blur-none">
            <CardHeader className="text-center">
              <Image
                src="/Statstrike_logo.jpg"
                alt="StatStrike Logo"
                width={200}
                height={200}
                className="mx-auto"
              />
              <CardTitle className="text-3xl font-bold">Login</CardTitle>
              <CardDescription className="text-balance text-card-foreground/80">
                Enter your email below to login to your account
              </CardDescription>
            </CardHeader>
            <CardContent className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="m@example.com"
                  required
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" required />
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Checkbox id="remember" />
                    <Label htmlFor="remember" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">Remember me</Label>
                  </div>
                  <Link
                    href="/forgot-password"
                    className="inline-block text-sm underline"
                  >
                    Forgot your password?
                  </Link>
                </div>
              </div>
              <Button asChild className="w-full" variant="default">
                <Link href="/dashboard">Login</Link>
              </Button>
              <Button variant="outline" className="w-full">
                Login with Google
              </Button>
              <div className="mt-4 text-center text-sm">
                Don&apos;t have an account?{' '}
                <Link href="/signup" className="underline">
                  Sign up
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

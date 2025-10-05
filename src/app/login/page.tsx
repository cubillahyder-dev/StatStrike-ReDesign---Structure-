'use client';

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
import { useAuth } from '@/context/authentication-context';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    // Basic validation
    if (!username || !password) {
      toast({
        variant: 'destructive',
        title: 'Login Failed',
        description: 'Please enter both username and password.',
      });
      return;
    }

    // In a real app, you'd verify credentials here.
    // For this prototype, we'll just log the user in.
    const userData = {
      username: username,
      fullName: 'John Doe', // Placeholder
      bio: 'Pushing limits and breaking sweat.',
      fitnessLevel: 'intermediate' as const,
      avatar: 'https://picsum.photos/seed/user-avatar/100/100',
    };

    login(userData);
    toast({
        title: 'Login Successful',
        description: `Welcome back, ${username}!`,
    });
    router.push('/dashboard');
  };

  return (
    <div className="w-full lg:grid lg:min-h-[calc(100vh-4rem)] lg:grid-cols-2 xl:min-h-[calc(100vh-4rem)]">
      <div className="relative hidden h-full flex-col bg-muted p-10 text-white lg:flex dark:border-r">
         <div className="absolute inset-0 bg-zinc-900" />
         <Image
            src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxmaXRuZXNzfGVufDB8fHx8MTc1OTYyMjU0Nnww&ixlib=rb-4.1.0&q=80&w=1080"
            alt="A person working out in a gym"
            fill
            className="object-cover opacity-30"
            data-ai-hint="fitness gym"
        />
        <div className="relative z-20 flex items-center text-lg font-medium">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mr-2 h-6 w-6"
          >
            <path d="M15 14c.2-1 .7-1.7 1.5-2.5C17.3 10.7 18 9.9 18 9c0-1.1-.9-2-2-2s-2 .9-2 2c0 .9.7 1.7 1.5 2.5" />
            <path d="M12 6c.2-1 .7-1.7 1.5-2.5C14.3 2.7 15 1.9 15 1c0-1.1-.9-2-2-2S11 .9 11 2c0 .9.7 1.7 1.5 2.5" />
            <path d="M9 14c-.2-1-.7-1.7-1.5-2.5C6.7 10.7 6 9.9 6 9c0-1.1.9-2 2-2s2 .9 2 2c0 .9-.7 1.7-1.5 2.5" />
            <path d="M20 18h-4" />
            <path d="M12 18H4" />
            <path d="M20 22h-4" />
            <path d="M12 22H4" />
          </svg>
          StatStrike
        </div>
        <div className="relative z-20 mt-auto">
          <blockquote className="space-y-2">
            <p className="text-lg">
              &ldquo;The only bad workout is the one that didn&apos;t happen. This app helps me stay accountable and push my limits every single day.&rdquo;
            </p>
            <footer className="text-sm">Sofia Davis</footer>
          </blockquote>
        </div>
      </div>
      <div className="flex items-center justify-center py-12">
        <div className="mx-auto grid w-[350px] gap-6">
          <div className="grid gap-2 text-center">
            <h1 className="text-3xl font-bold">Login</h1>
            <p className="text-balance text-muted-foreground">
              Enter your username below to login to your account
            </p>
          </div>
          <div className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                type="text"
                placeholder="YourUsername"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Password</Label>
                <Link
                  href="/forgot-password"
                  className="ml-auto inline-block text-sm underline"
                >
                  Forgot your password?
                </Link>
              </div>
              <Input 
                id="password" 
                type="password" 
                required 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleLogin()}
              />
            </div>
            <Button type="submit" className="w-full" onClick={handleLogin}>
              Login
            </Button>
            <Button variant="outline" className="w-full">
              Login with Google
            </Button>
          </div>
          <div className="mt-4 text-center text-sm">
            Don&apos;t have an account?{' '}
            <Link href="#" className="underline">
              Sign up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

'use client';

import { redirect } from 'next/navigation';
import { useEffect } from 'react';
import { useAuth } from '@/context/authentication-context';

export default function Home() {
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    if (isAuthenticated) {
      redirect('/dashboard');
    } else {
      // Redirect to login or show a landing page if not authenticated.
      // For now, we'll assume we want to go to the dashboard if a user exists.
      // If no user, they should probably go to a login page.
      // Let's redirect to dashboard for now as login page doesn't exist yet.
      redirect('/dashboard');
    }
  }, [isAuthenticated]);

  return null;
}
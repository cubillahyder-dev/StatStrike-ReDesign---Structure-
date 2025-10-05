import type {Metadata} from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import AppLayout from '@/components/layout/app-layout';
import { AuthenticationProvider } from '@/context/authentication-context';
import { useAuth } from '@/context/authentication-context';

export const metadata: Metadata = {
  title: 'StatStrike',
  description: 'Log workouts, follow programs, and get personalized recommendations.',
};

const UnauthenticatedLayout = ({ children }: { children: React.ReactNode }) => {
  return <>{children}</>;
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="font-body antialiased">
        <AuthenticationProvider>
          <MainContent>
            {children}
          </MainContent>
        </AuthenticationProvider>
        <Toaster />
      </body>
    </html>
  );
}


function MainContent({ children }: { children: React.ReactNode }) {
  const { isAuthenticated } = useAuth();
  
  if (!isAuthenticated) {
    return <UnauthenticatedLayout>{children}</UnauthenticatedLayout>
  }
  
  return <AppLayout>{children}</AppLayout>
}

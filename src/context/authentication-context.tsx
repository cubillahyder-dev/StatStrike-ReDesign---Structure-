'use client';

import {
  createContext,
  useContext,
  useState,
  useEffect,
  type ReactNode,
} from 'react';

// Define the shape of your user data
interface User {
  username: string;
  fullName: string;
  bio?: string;
  fitnessLevel?: 'beginner' | 'intermediate' | 'advanced';
  avatar?: string;
}

// Define the context type
interface AuthContextType {
  user: User | null;
  login: (userData: User) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

// Create the context
const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Create the provider component
export function AuthenticationProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  // On initial load, check localStorage for user data
  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('statstrike_user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error('Failed to parse user data from localStorage', error);
      localStorage.removeItem('statstrike_user');
    }
  }, []);

  const login = (userData: User) => {
    setUser(userData);
    localStorage.setItem('statstrike_user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('statstrike_user');
  };

  const isAuthenticated = !!user;

  const value = { user, login, logout, isAuthenticated };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// Create a custom hook to use the auth context
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthenticationProvider');
  }
  return context;
}

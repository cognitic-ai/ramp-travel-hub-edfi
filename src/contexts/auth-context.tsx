import React, { createContext, useContext, useEffect, useState } from 'react';
import { rampAPI, mockUser, type RampUser } from '@/services/ramp-api';
import * as SecureStore from 'expo-secure-store';

interface AuthContextType {
  user: RampUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (apiKey: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<RampUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const isAuthenticated = !!user;

  useEffect(() => {
    checkAuthState();
  }, []);

  async function checkAuthState() {
    try {
      setIsLoading(true);
      const apiKey = await SecureStore.getItemAsync('ramp_api_key');

      if (apiKey) {
        // For demo purposes, use mock user
        // In production, this would call rampAPI.getCurrentUser()
        setUser(mockUser);
      }
    } catch (error) {
      console.error('Auth check failed:', error);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }

  async function login(apiKey: string) {
    try {
      setIsLoading(true);
      await rampAPI.setApiKey(apiKey);

      // For demo purposes, use mock user
      // In production, this would call rampAPI.getCurrentUser()
      setUser(mockUser);
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  }

  async function logout() {
    try {
      setIsLoading(true);
      await rampAPI.clearApiKey();
      setUser(null);
    } catch (error) {
      console.error('Logout failed:', error);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
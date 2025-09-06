import React, { createContext, useContext } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { API_BASE } from '../lib/api';
import type { User, LoginResponse, RegisterResponse } from '../lib/types';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<LoginResponse>;
  register: (
    email: string,
    name: string,
    password: string
  ) => Promise<RegisterResponse>;
  logout: () => Promise<void>;
  isLoading: boolean;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

interface AuthProviderProps {
  children: React.ReactNode;
}

async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE}${endpoint}`;
  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    credentials: 'include',
    ...options,
  };

  const response = await fetch(url, config);

  if (!response.ok) {
    const error = await response
      .json()
      .catch(() => ({ error: 'Došlo je do greške' }));
    throw new Error(error.error || 'Zahtjev nije uspio');
  }

  return response.json();
}

export function AuthProvider({ children }: AuthProviderProps) {
  const queryClient = useQueryClient();

  const {
    data: user,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['user'],
    queryFn: () => apiRequest<User>('/me'),
    retry: false,
  });

  // Handle auth errors by clearing user data
  React.useEffect(() => {
    if (error) {
      queryClient.setQueryData(['user'], null);
      queryClient.removeQueries({ queryKey: ['user'] });
    }
  }, [error, queryClient]);

  const loginMutation = useMutation({
    mutationFn: ({ email, password }: { email: string; password: string }) =>
      apiRequest<{ user: User }>('/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
      }),
    onSuccess: (data) => {
      // Cookie is set by the server, just update the user data
      queryClient.setQueryData(['user'], data.user);
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });

  const registerMutation = useMutation({
    mutationFn: ({
      email,
      name,
      password,
    }: {
      email: string;
      name: string;
      password: string;
    }) =>
      apiRequest<{ user: User }>('/register', {
        method: 'POST',
        body: JSON.stringify({ email, name, password }),
      }),
    onSuccess: (data) => {
      // Cookie is set by the server, just update the user data
      queryClient.setQueryData(['user'], data.user);
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });

  const logout = async () => {
    try {
      await apiRequest('/logout', { method: 'POST' });
    } catch (error) {
      // Even if the logout request fails, we should clear the user data
      console.warn('Logout request failed:', error);
    }
    queryClient.setQueryData(['user'], null);
    queryClient.removeQueries({ queryKey: ['user'] });
  };

  const login = async (email: string, password: string) => {
    const result = await loginMutation.mutateAsync({ email, password });
    return result;
  };

  const register = async (email: string, name: string, password: string) => {
    const result = await registerMutation.mutateAsync({
      email,
      name,
      password,
    });
    return result;
  };

  const value: AuthContextType = {
    user: user || null,
    login,
    register,
    logout,
    isLoading:
      isLoading || loginMutation.isPending || registerMutation.isPending,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

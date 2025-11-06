import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, AuthState, UserRole } from '../types';

interface AuthContextType extends AuthState {
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
  updateUser: (userData: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: false,
    error: null,
  });

  // Mock login function - would connect to backend in production
  const login = async (email: string, password: string) => {
    setAuthState({ ...authState, isLoading: true, error: null });
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock user data - in production, this would come from your backend
      let role: UserRole = 'patient';
      if (email === 'doctor@example.com') role = 'doctor';
      if (email === 'admin@example.com') role = 'admin';
      
      const user: User = {
        id: '1',
        name: email.split('@')[0],
        email,
        role,
      };
      
      setAuthState({
        user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
      
      // Store user in localStorage for persistence
      localStorage.setItem('user', JSON.stringify(user));
    } catch (error) {
      setAuthState({
        ...authState,
        isLoading: false,
        error: 'Invalid credentials',
      });
    }
  };

  const register = async (name: string, email: string, password: string) => {
    setAuthState({ ...authState, isLoading: true, error: null });
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const user: User = {
        id: '1',
        name,
        email,
        role: 'patient',
      };
      
      setAuthState({
        user,
        isAuthenticated: true,
        isLoading: false,
        error: null,
      });
      
      localStorage.setItem('user', JSON.stringify(user));
    } catch (error) {
      setAuthState({
        ...authState,
        isLoading: false,
        error: 'Registration failed',
      });
    }
  };

  const logout = () => {
    localStorage.removeItem('user');
    setAuthState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,
    });
  };

  const updateUser = (userData: Partial<User>) => {
    if (authState.user) {
      const updatedUser = { ...authState.user, ...userData };
      setAuthState({
        ...authState,
        user: updatedUser,
      });
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  // Check for stored user on initial load
  React.useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        setAuthState({
          user,
          isAuthenticated: true,
          isLoading: false,
          error: null,
        });
      } catch (error) {
        localStorage.removeItem('user');
      }
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        ...authState,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
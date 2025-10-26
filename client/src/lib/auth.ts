import { useState, useEffect } from 'react';
import { createAuthHeaders, initializeCSRF } from './csrf';

export interface User {
  id: string;
  username: string;
  email: string;
  display_name: string;
  is_anonymous: boolean;
  profile_visibility: string;
  created_at: string;
}

export interface AuthState {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
}

// Global auth state
let authState: AuthState = {
  user: null,
  isLoading: true,
  isAuthenticated: false,
};

const authListeners: ((state: AuthState) => void)[] = [];

// Notify all listeners of auth state changes
const notifyAuthListeners = () => {
  authListeners.forEach(listener => listener(authState));
};

// Check current authentication status
export const checkAuthStatus = async (): Promise<User | null> => {
  try {
    const response = await fetch('/api/auth/users/me/', {
      credentials: 'include',
    });

    if (response.ok) {
      const data = await response.json();
      if (data) {
        const user: User = {
          id: data.id,
          username: data.username,
          email: data.email,
          display_name: data.displayName || data.display_name,
          is_anonymous: data.isAnonymous || data.is_anonymous_user,
          profile_visibility: data.profileVisibility || data.profile_visibility,
          created_at: data.createdAt || data.created_at,
        };
        authState = {
          user,
          isLoading: false,
          isAuthenticated: true,
        };
        notifyAuthListeners();
        return user;
      }
    }
    
    // Handle 401/403 as not authenticated (expected for unauthenticated users)
    if (response.status === 401 || response.status === 403) {
      authState = {
        user: null,
        isLoading: false,
        isAuthenticated: false,
      };
      notifyAuthListeners();
      return null;
    }
    
    // Not authenticated
    authState = {
      user: null,
      isLoading: false,
      isAuthenticated: false,
    };
    notifyAuthListeners();
    return null;
  } catch (error) {
    // Don't log 403/401 errors as they're expected for unauthenticated users
    if (error instanceof TypeError && error.message.includes('fetch')) {
      console.error('Network error during auth check:', error);
    }
    authState = {
      user: null,
      isLoading: false,
      isAuthenticated: false,
    };
    notifyAuthListeners();
    return null;
  }
};

// Get current user (synchronous)
export const getCurrentUser = (): User | null => {
  return authState.user;
};

// Get current auth state
export const getAuthState = (): AuthState => {
  return authState;
};

// Hook for using auth state in components
export const useAuth = () => {
  const [state, setState] = useState<AuthState>(authState);

  useEffect(() => {
    // Add listener for auth state changes
    const listener = (newState: AuthState) => {
      setState(newState);
    };
    
    authListeners.push(listener);

    // Check auth status on mount if not already checked
    if (authState.isLoading) {
      checkAuthStatus();
    }

    // Cleanup listener on unmount
    return () => {
      const index = authListeners.indexOf(listener);
      if (index > -1) {
        authListeners.splice(index, 1);
      }
    };
  }, []);

  return state;
};

// Login function
export const login = async (email: string, password: string): Promise<{ success: boolean; message?: string; user?: User }> => {
  try {
    const response = await fetch('/api/auth/login/', {
      method: 'POST',
      headers: createAuthHeaders(),
      body: JSON.stringify({ email, password }),
      credentials: 'include',
    });

    const data = await response.json();

    if (data.success && data.user) {
      const user: User = {
        id: data.user.id,
        username: data.user.username,
        email: data.user.email,
        display_name: data.user.displayName,
        is_anonymous: data.user.isAnonymous,
        profile_visibility: data.user.profileVisibility,
        created_at: data.user.createdAt,
      };
      authState = {
        user,
        isLoading: false,
        isAuthenticated: true,
      };
      notifyAuthListeners();
      return { success: true, user };
    }

    return { success: false, message: data.message || 'Login failed' };
  } catch (error) {
    console.error('Login error:', error);
    return { success: false, message: 'Network error. Please try again.' };
  }
};

// Logout function
export const logout = async (): Promise<{ success: boolean; message?: string }> => {
  try {
    const response = await fetch('/api/auth/logout/', {
      method: 'POST',
      headers: createAuthHeaders(),
      credentials: 'include',
    });

    const data = await response.json();

    // Clear auth state regardless of response
    authState = {
      user: null,
      isLoading: false,
      isAuthenticated: false,
    };
    notifyAuthListeners();

    return { success: true };
  } catch (error) {
    console.error('Logout error:', error);
    // Still clear local state even if request failed
    authState = {
      user: null,
      isLoading: false,
      isAuthenticated: false,
    };
    notifyAuthListeners();
    return { success: false, message: 'Logout failed' };
  }
};

// Initialize auth state on app load
export const initializeAuth = async () => {
  try {
    await initializeCSRF();
    await checkAuthStatus();
  } catch (error) {
    // Silently handle initialization errors
    console.debug('Auth initialization failed, continuing without authentication');
    authState = {
      user: null,
      isLoading: false,
      isAuthenticated: false,
    };
    notifyAuthListeners();
  }
};
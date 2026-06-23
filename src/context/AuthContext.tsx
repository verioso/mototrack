import React, { createContext, useState, useCallback, ReactNode } from 'react';
import { User, LoginCredentials } from '../types';
import { authService } from '../services';
import { storage } from '../utils/storage';

interface AuthState {
  user: User | null;
  token: string | null;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  // kept for backward-compat with session restore in _layout.tsx
  setUser: (user: User | null) => void;
  setToken: (token: string | null) => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // ── Single atomic state so login/logout never produce a half-set render ──
  const [authState, setAuthState] = useState<AuthState>({ user: null, token: null });
  const [isLoading, setIsLoading] = useState(false);

  const login = useCallback(async (credentials: LoginCredentials) => {
    setIsLoading(true);
    try {
      const response = await authService.login(credentials);
      if (response.success && response.data) {
        const { user: loggedInUser, token: authToken } = response.data;
        await storage.setToken(authToken);
        await storage.setUserData(loggedInUser);
        // Single update — isAuthenticated flips in one render
        setAuthState({ user: loggedInUser, token: authToken });
      } else {
        throw new Error(response.message || 'Login failed');
      }
    } finally {
      setIsLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    // Clear storage first, then clear state in one update
    await storage.removeToken();
    await storage.removeUserData();
    setAuthState({ user: null, token: null });
  }, []);

  // Backward-compat setters used by the session-restore in _layout.tsx
  const setUser = useCallback((user: User | null) => {
    setAuthState(prev => ({ ...prev, user }));
  }, []);

  const setToken = useCallback((token: string | null) => {
    setAuthState(prev => ({ ...prev, token }));
  }, []);

  const value: AuthContextType = {
    user: authState.user,
    token: authState.token,
    isLoading,
    isAuthenticated: !!authState.token && !!authState.user,
    login,
    logout,
    setUser,
    setToken,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const refreshMe = async () => {
    const res = await authAPI.me();
    setUser(res.data.user);
    return res.data.user;
  };

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const res = await authAPI.me();
        if (!cancelled) setUser(res.data.user);
      } catch (e) {
        if (!cancelled) setUser(null);
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const value = useMemo(
    () => ({
      user,
      isLoading,
      isAuthenticated: Boolean(user),
      refreshMe,
      login: async ({ email, password }) => {
        await authAPI.login({ email, password });
        return refreshMe();
      },
      register: async ({ company, user: regUser }) => {
        await authAPI.register({ company, user: regUser });
        return refreshMe();
      },
      logout: async () => {
        await authAPI.logout();
        setUser(null);
      },
    }),
    [user, isLoading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}


"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import { api } from "@/api/client";
import { tokens } from "@/api/tokens";
import { useQueryClient } from "@tanstack/react-query";

interface User {
  id: string;
  email: string;
  displayName: string;
}

type Status = "loading" | "authenticated" | "anonymous";

export type AuthError =
  | "invalid_credentials"
  | "email_taken"
  | "invalid_data"
  | "too_many_requests"
  | "unknown";

interface AuthContextValue {
  user: User | null;
  status: Status;
  login: (email: string, password: string) => Promise<AuthError | null>;
  register: (
    email: string,
    password: string,
    displayName: string,
  ) => Promise<AuthError | null>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [status, setStatus] = useState<Status>("loading");

  const queryClient = useQueryClient();

  const applyUser = useCallback((next: User | null) => {
    setUser(next);
    setStatus(next ? "authenticated" : "anonymous");
  }, []);

  useEffect(() => {
    let cancelled = false;
    api
      .GET("/auth/me")
      .then(({ data }) => {
        if (!cancelled) applyUser(data ?? null);
      })
      .catch(() => {
        if (!cancelled) applyUser(null);
      });
    return () => {
      cancelled = true;
    };
  }, [applyUser]);

  const loadUser = useCallback(async () => {
    const { data } = await api.GET("/auth/me");
    applyUser(data ?? null);
  }, [applyUser]);

  const login = useCallback<AuthContextValue["login"]>(
    async (email, password) => {
      const { data, response } = await api.POST("/auth/login", {
        body: { email, password },
      });
      if (!data) {
        if (response.status === 401) return "invalid_credentials";
        if (response.status === 429) return "too_many_requests";
        return "unknown";
      }
      tokens.set(data.accessToken);
      await loadUser();
      return null;
    },
    [loadUser],
  );

  const register = useCallback<AuthContextValue["register"]>(
    async (email, password, displayName) => {
      const { response } = await api.POST("/auth/register", {
        body: { email, password, displayName },
      });
      if (!response.ok) {
        if (response.status === 409) return "email_taken";
        if (response.status === 429) return "too_many_requests";
        if (response.status === 400) return "invalid_data";
        return "unknown";
      }
      return login(email, password);
    },
    [login],
  );

  const logout = useCallback(async () => {
    await api.POST("/auth/logout");
    tokens.clear();
    queryClient.clear();
    setUser(null);
    setStatus("anonymous");
  }, [queryClient]);

  const value = useMemo(
    () => ({ user, status, login, register, logout }),
    [user, status, login, register, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}

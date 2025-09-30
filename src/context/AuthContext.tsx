import React, { createContext, useContext, useEffect, useMemo, useState, useCallback } from "react";
import type { UserAccount, UserProfilePatch, UserRegistrationPayload } from "@/types/user";

interface AuthOperationSuccess {
  success: true;
}

interface AuthOperationFailure {
  success: false;
  error?: string;
}

export type AuthOperationResult = AuthOperationSuccess | AuthOperationFailure;

interface AuthContextValue {
  user: UserAccount | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<AuthOperationResult>;
  register: (payload: UserRegistrationPayload) => Promise<AuthOperationResult>;
  logout: () => void;
  updateProfile: (patch: UserProfilePatch) => Promise<void>;
  refresh: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = "app.auth.user";
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL?.replace(/\/$/, "") ?? "";

const withBaseUrl = (path: string) => `${API_BASE_URL}${path}`;

const toUserAccount = (payload: any): UserAccount => {
  const progress = payload?.progress ?? {};
  return {
    id: payload.id,
    name: payload.name,
    email: payload.email,
    language: payload.language,
    photoDataUrl: payload.photoDataUrl ?? undefined,
    preferences: payload.preferences ?? undefined,
    progress: ((): UserAccount["progress"] => {
      const milestones = Array.isArray(progress.milestones)
        ? progress.milestones.filter((item: unknown): item is string => typeof item === "string")
        : [];

      const routineMilestones = Array.isArray(progress.routineMilestones)
        ? progress.routineMilestones.filter((item: unknown): item is string => typeof item === "string")
        : [];

      const month = typeof progress.monthlySummary?.month === "string" ? progress.monthlySummary.month : undefined;
      const monthlySummary = month
        ? {
            month,
            completions: Number(progress.monthlySummary?.completions ?? 0),
            focusKey:
              typeof progress.monthlySummary?.focusKey === "string"
                ? progress.monthlySummary.focusKey
                : "startStrong",
            updatedAt:
              typeof progress.monthlySummary?.updatedAt === "string"
                ? progress.monthlySummary.updatedAt
                : new Date().toISOString(),
            milestones: Array.isArray(progress.monthlySummary?.milestones)
              ? progress.monthlySummary.milestones.filter((item: unknown): item is string => typeof item === "string")
              : [],
          }
        : undefined;

      const routineMonth = typeof progress.routineMonthlySummary?.month === "string" ? progress.routineMonthlySummary.month : undefined;
      const routineMonthlySummary = routineMonth
        ? {
            month: routineMonth,
            completions: Number(progress.routineMonthlySummary?.completions ?? 0),
            focusKey:
              typeof progress.routineMonthlySummary?.focusKey === "string"
                ? progress.routineMonthlySummary.focusKey
                : "startStrong",
            updatedAt:
              typeof progress.routineMonthlySummary?.updatedAt === "string"
                ? progress.routineMonthlySummary.updatedAt
                : new Date().toISOString(),
            milestones: Array.isArray(progress.routineMonthlySummary?.milestones)
              ? progress.routineMonthlySummary.milestones.filter((item: unknown): item is string => typeof item === "string")
              : [],
          }
        : undefined;

      return {
        challengeStreak: Number(progress.challengeStreak ?? 0),
        challengeTotalCompleted: Number(progress.challengeTotalCompleted ?? 0),
        lastChallengeCompletion:
          typeof progress.lastChallengeCompletion === "string"
            ? progress.lastChallengeCompletion
            : undefined,
        routineStreak: Number(progress.routineStreak ?? 0),
        routineTotalCompleted: Number(progress.routineTotalCompleted ?? 0),
        lastRoutineCompletion:
          typeof progress.lastRoutineCompletion === "string"
            ? progress.lastRoutineCompletion
            : undefined,
        milestones,
        routineMilestones,
        monthlySummary,
        routineMonthlySummary,
      };
    })(),
  };
};

const readStoredUser = (): UserAccount | null => {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.id) return null;
    return toUserAccount(parsed);
  } catch (error) {
    console.warn("auth: failed to read stored user", error);
    return null;
  }
};

const persistUser = (user: UserAccount | null) => {
  if (typeof window === "undefined") return;
  try {
    if (user) localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.warn("auth: failed to persist user", error);
  }
};

const request = async <T,>(path: string, init?: RequestInit): Promise<T> => {
  const response = await fetch(withBaseUrl(path), {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
  });

  const text = await response.text();
  const data = text ? (JSON.parse(text) as unknown) : undefined;

  if (!response.ok) {
    const message = (data as { error?: string })?.error ?? response.statusText;
    throw new Error(message || "Request failed");
  }

  return data as T;
};

const failure = (error: unknown, fallback?: string): AuthOperationFailure => ({
  success: false,
  error: error instanceof Error && error.message ? error.message : fallback,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserAccount | null>(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    if (!user?.id) return;
    try {
      const result = await request<{ user: any }>(`/api/users/${user.id}`);
      const nextUser = toUserAccount(result.user);
      setUser(nextUser);
      persistUser(nextUser);
    } catch (error) {
      console.error("auth: failed to refresh user", error);
    }
  }, [user?.id]);

  useEffect(() => {
    const bootstrap = async () => {
      const stored = readStoredUser();
      if (stored) {
        setUser(stored);
        try {
          const result = await request<{ user: any }>(`/api/users/${stored.id}`);
          const freshUser = toUserAccount(result.user);
          setUser(freshUser);
          persistUser(freshUser);
        } catch (error) {
          console.error("auth: failed to fetch user from API", error);
        }
      }
      setLoading(false);
    };

    bootstrap();
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<AuthOperationResult> => {
    try {
      const result = await request<{ user: any }>("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });
      const loggedUser = toUserAccount(result.user);
      setUser(loggedUser);
      persistUser(loggedUser);
      return { success: true };
    } catch (error) {
      console.warn("auth: login failed", error);
      return failure(error, "Login failed");
    }
  }, []);

  const register = useCallback(
    async (payload: UserRegistrationPayload): Promise<AuthOperationResult> => {
      try {
        const result = await request<{ user: any }>("/api/auth/register", {
          method: "POST",
          body: JSON.stringify(payload),
        });
        const createdUser = toUserAccount(result.user);
        setUser(createdUser);
        persistUser(createdUser);
        return { success: true };
      } catch (error) {
        console.warn("auth: register failed", error);
        return failure(error, "Registration failed");
      }
    },
    []
  );

  const logout = useCallback(() => {
    setUser(null);
    persistUser(null);
  }, []);

  const updateProfile = useCallback(
    async (patch: UserProfilePatch) => {
      if (!user?.id) return;
      const result = await request<{ user: any }>(`/api/users/${user.id}`, {
        method: "PUT",
        body: JSON.stringify(patch),
      });
      const updatedUser = toUserAccount(result.user);
      setUser(updatedUser);
      persistUser(updatedUser);
    },
    [user?.id]
  );

  const value = useMemo<AuthContextValue>(
    () => ({ user, loading, login, register, logout, updateProfile, refresh }),
    [user, loading, login, register, logout, updateProfile, refresh]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

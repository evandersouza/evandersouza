import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { UserAccount } from "@/types/user";
import { LanguageCode } from "@/types/i18n";

interface AuthContextValue {
  user: UserAccount | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  register: (account: Omit<UserAccount, "id">) => Promise<boolean>;
  logout: () => void;
  updateProfile: (patch: Partial<Omit<UserAccount, "id" | "email">>) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = "app.auth.user";

const defaultLanguage: LanguageCode = "pt";

const applyDefaults = (partial: Partial<UserAccount>): UserAccount => ({
  id: partial.id ?? crypto.randomUUID(),
  name: partial.name ?? "",
  email: partial.email ?? "",
  password: partial.password ?? "",
  photoDataUrl: partial.photoDataUrl,
  language: (partial.language as LanguageCode) ?? defaultLanguage,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserAccount | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<UserAccount>;
        setUser(applyDefaults(parsed));
      }
    } catch {}
    setLoading(false);
  }, []);

  const persist = (u: UserAccount | null) => {
    try {
      if (u) localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {}
  };

  const login = async (email: string, password: string) => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return false;
      const saved = applyDefaults(JSON.parse(raw) as Partial<UserAccount>);
      if (saved.email.toLowerCase() === email.toLowerCase() && saved.password === password) {
        setUser(saved);
        return true;
      }
      return false;
    } catch {
      return false;
    }
  };

  const register = async (account: Omit<UserAccount, "id">) => {
    const newUser: UserAccount = applyDefaults({ id: crypto.randomUUID(), ...account });
    setUser(newUser);
    persist(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
    persist(null);
  };

  const updateProfile = (patch: Partial<Omit<UserAccount, "id" | "email">>) => {
    setUser((prev) => {
      if (!prev) return prev;
      const next = applyDefaults({ ...prev, ...patch });
      persist(next);
      return next;
    });
  };

  const value = useMemo<AuthContextValue>(
    () => ({ user, loading, login, register, logout, updateProfile }),
    [user, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
};

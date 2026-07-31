"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type { Client } from "@/lib/types";
import { getBackend } from "@/lib/backend";
import type { SignUpInput } from "@/lib/backend/types";

interface AuthContextValue {
  client: Client | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<string | null>;
  signUp: (input: SignUpInput) => Promise<string | null>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const backend = useMemo(() => getBackend(), []);
  const [client, setClient] = useState<Client | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    backend
      .getCurrentClient()
      .then((c) => active && setClient(c))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, [backend]);

  const signIn = useCallback(
    async (email: string, password: string): Promise<string | null> => {
      const res = await backend.signIn(email, password);
      if (!res.ok) return res.error;
      setClient(res.client);
      return null;
    },
    [backend]
  );

  const signUp = useCallback(
    async (input: SignUpInput): Promise<string | null> => {
      const res = await backend.signUp(input);
      if (!res.ok) return res.error;
      setClient(res.client);
      return null;
    },
    [backend]
  );

  const signOut = useCallback(async () => {
    await backend.signOut();
    setClient(null);
  }, [backend]);

  const value = useMemo(
    () => ({ client, loading, signIn, signUp, signOut }),
    [client, loading, signIn, signUp, signOut]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within <AuthProvider>");
  return ctx;
}

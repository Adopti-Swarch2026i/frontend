import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { User } from "@/domain/entities/User";
import { useDependencies } from "./DependencyContext";

interface AuthState {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  register: (
    email: string,
    password: string,
    displayName: string
  ) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const { authRepository } = useDependencies();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = authRepository.onAuthStateChanged((u) => {
      setUser(u);
      setLoading(false);
    });
    return unsubscribe;
  }, [authRepository]);

  const login = async (email: string, password: string) => {
    const u = await authRepository.signInWithEmail(email, password);
    setUser(u);
  };

  const loginWithGoogle = async () => {
    const u = await authRepository.signInWithGoogle();
    setUser(u);
  };

  const register = async (
    email: string,
    password: string,
    displayName: string
  ) => {
    const u = await authRepository.signUp(email, password, displayName);
    setUser(u);
  };

  const logout = async () => {
    await authRepository.signOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, loginWithGoogle, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuthContext(): AuthState {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuthContext must be used within AuthProvider");
  }
  return context;
}

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import type { User } from "@/domain/entities/User";
import type { ProfileUpdate } from "@/domain/ports/out/AuthRepository";
import { useDependencies } from "./DependencyContext";

interface AuthState {
  user: User | null;
  loading: boolean;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  updateProfile: (data: ProfileUpdate) => Promise<void>;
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

  const loginWithGoogle = async () => {
    const u = await authRepository.signInWithGoogle();
    setUser(u);
  };

  const logout = async () => {
    await authRepository.signOut();
    setUser(null);
  };

  const updateProfile = async (data: ProfileUpdate) => {
    const updated = await authRepository.updateProfile(data);
    setUser(updated);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, loginWithGoogle, logout, updateProfile }}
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

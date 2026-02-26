import type { User } from "../../entities/User";

export interface AuthPort {
  login(email: string, password: string): Promise<User>;
  loginWithGoogle(): Promise<User>;
  register(
    email: string,
    password: string,
    displayName: string
  ): Promise<User>;
  logout(): Promise<void>;
  getCurrentUser(): User | null;
  getToken(): Promise<string | null>;
  onAuthStateChanged(callback: (user: User | null) => void): () => void;
}

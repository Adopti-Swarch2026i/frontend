import type { AuthRepository, ProfileUpdate } from "@/domain/ports/out/AuthRepository";
import type { User } from "@/domain/entities/User";

const MOCK_USER: User = {
  id: "mock-user-001",
  email: "demo@petfinder.com",
  displayName: "Usuario Demo",
  photoURL: undefined,
};

const SESSION_KEY = "petfinder_mock_user";

function loadSession(): User | null {
  try {
    const stored = sessionStorage.getItem(SESSION_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

function saveSession(user: User | null) {
  if (user) {
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } else {
    sessionStorage.removeItem(SESSION_KEY);
  }
}

export class MockAuthAdapter implements AuthRepository {
  private user: User | null = loadSession();
  private listeners: Array<(user: User | null) => void> = [];

  async signInWithEmail(_email: string, _password: string): Promise<User> {
    this.user = { ...MOCK_USER, email: _email };
    this.notifyListeners();
    return this.user;
  }

  async signInWithGoogle(): Promise<User> {
    this.user = MOCK_USER;
    this.notifyListeners();
    return this.user;
  }

  async signUp(
    email: string,
    _password: string,
    displayName: string
  ): Promise<User> {
    this.user = { ...MOCK_USER, email, displayName };
    this.notifyListeners();
    return this.user;
  }

  async signOut(): Promise<void> {
    this.user = null;
    this.notifyListeners();
  }

  async updateProfile(data: ProfileUpdate): Promise<User> {
    if (!this.user) throw new Error("No hay usuario autenticado");
    this.user = { ...this.user, ...data };
    this.notifyListeners();
    return this.user;
  }

  getCurrentUser(): User | null {
    return this.user;
  }

  async getIdToken(): Promise<string | null> {
    return this.user ? "mock-jwt-token" : null;
  }

  onAuthStateChanged(callback: (user: User | null) => void): () => void {
    this.listeners.push(callback);
    setTimeout(() => callback(this.user), 0);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== callback);
    };
  }

  private notifyListeners() {
    saveSession(this.user);
    this.listeners.forEach((l) => l(this.user));
  }
}

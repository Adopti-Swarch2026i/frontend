import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  onAuthStateChanged as firebaseOnAuthStateChanged,
  updateProfile as firebaseUpdateProfile,
} from "firebase/auth";
import { auth } from "./firebaseConfig";
import type { AuthRepository, ProfileUpdate } from "@/domain/ports/out/AuthRepository";
import type { User } from "@/domain/entities/User";
import type { User as FirebaseUser } from "firebase/auth";

const PHONE_STORAGE_KEY = "user_phone_";

const mapFirebaseUser = (firebaseUser: FirebaseUser): User => ({
  id: firebaseUser.uid,
  email: firebaseUser.email ?? "",
  displayName: firebaseUser.displayName ?? "",
  photoURL: firebaseUser.photoURL ?? undefined,
  phone: localStorage.getItem(PHONE_STORAGE_KEY + firebaseUser.uid) ?? undefined,
});

function requireAuth() {
  if (!auth) throw new Error("Firebase Auth not initialized. Set VITE_FIREBASE_API_KEY in .env");
  return auth;
}

export class FirebaseAuthAdapter implements AuthRepository {
  async signInWithEmail(email: string, password: string): Promise<User> {
    const credential = await signInWithEmailAndPassword(requireAuth(), email, password);
    return mapFirebaseUser(credential.user);
  }

  async signInWithGoogle(): Promise<User> {
    const provider = new GoogleAuthProvider();
    const credential = await signInWithPopup(requireAuth(), provider);
    return mapFirebaseUser(credential.user);
  }

  async signUp(
    email: string,
    password: string,
    displayName: string
  ): Promise<User> {
    const credential = await createUserWithEmailAndPassword(
      requireAuth(),
      email,
      password
    );
    await firebaseUpdateProfile(credential.user, { displayName });
    return mapFirebaseUser(credential.user);
  }

  async signOut(): Promise<void> {
    await signOut(requireAuth());
  }

  async updateProfile(data: ProfileUpdate): Promise<User> {
    const user = requireAuth().currentUser;
    if (!user) throw new Error("No hay usuario autenticado");
    if (data.displayName !== undefined) {
      await firebaseUpdateProfile(user, { displayName: data.displayName });
      await user.reload();
    }
    if (data.phone !== undefined) {
      localStorage.setItem(PHONE_STORAGE_KEY + user.uid, data.phone);
    }
    return mapFirebaseUser(user);
  }

  getCurrentUser(): User | null {
    const user = auth?.currentUser;
    return user ? mapFirebaseUser(user) : null;
  }

  async getIdToken(): Promise<string | null> {
    const user = auth?.currentUser;
    if (!user) return null;
    return user.getIdToken();
  }

  onAuthStateChanged(callback: (user: User | null) => void): () => void {
    return firebaseOnAuthStateChanged(requireAuth(), (firebaseUser) => {
      callback(firebaseUser ? mapFirebaseUser(firebaseUser) : null);
    });
  }
}

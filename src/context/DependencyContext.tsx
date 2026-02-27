import { createContext, useContext, useMemo, type ReactNode } from "react";
import type { AuthRepository } from "@/domain/ports/out/AuthRepository";
import type { PetRepository } from "@/domain/ports/out/PetRepository";
import type { ChatRepository } from "@/domain/ports/out/ChatRepository";
import { MockAuthAdapter } from "@/adapters/out/mock/MockAuthAdapter";
import { MockPetAdapter } from "@/adapters/out/mock/MockPetAdapter";
import { MockChatAdapter } from "@/adapters/out/mock/MockChatAdapter";
import { FirebaseAuthAdapter } from "@/adapters/out/firebase/FirebaseAuthAdapter";
import { PetApiAdapter } from "@/adapters/out/api/PetApiAdapter";
import { ChatGraphQLAdapter } from "@/adapters/out/graphql/ChatGraphQLAdapter";
import { ChatWebSocketAdapter } from "@/adapters/out/websocket/ChatWebSocketAdapter";
import { ChatCompositeAdapter } from "@/adapters/out/ChatCompositeAdapter";
import axiosInstance from "@/adapters/out/api/axiosInstance";
import { apolloClient } from "@/adapters/out/graphql/apolloClient";
import { createStompClient } from "@/adapters/out/websocket/stompClient";

interface Dependencies {
  authRepository: AuthRepository;
  petRepository: PetRepository;
  chatRepository: ChatRepository;
}

const DependencyContext = createContext<Dependencies | null>(null);

const isMockMode = !import.meta.env.VITE_FIREBASE_API_KEY;

function createDependencies(): Dependencies {
  if (isMockMode) {
    console.info(
      "[PetFinder] Modo demo activo. Configura .env con Firebase para modo produccion."
    );
    return {
      authRepository: new MockAuthAdapter(),
      petRepository: new MockPetAdapter(),
      chatRepository: new MockChatAdapter(),
    };
  }

  const stompClient = createStompClient();
  return {
    authRepository: new FirebaseAuthAdapter(),
    petRepository: new PetApiAdapter(axiosInstance),
    chatRepository: new ChatCompositeAdapter(
      new ChatGraphQLAdapter(apolloClient),
      new ChatWebSocketAdapter(stompClient)
    ),
  };
}

export function DependencyProvider({ children }: { children: ReactNode }) {
  const deps = useMemo<Dependencies>(() => createDependencies(), []);

  return (
    <DependencyContext.Provider value={deps}>
      {children}
    </DependencyContext.Provider>
  );
}

export function useDependencies(): Dependencies {
  const context = useContext(DependencyContext);
  if (!context) {
    throw new Error("useDependencies must be used within DependencyProvider");
  }
  return context;
}

import { useState, useCallback, useEffect, useRef } from "react";
import { useDependencies } from "@/context/DependencyContext";
import type { Conversation } from "@/domain/entities/Conversation";
import type { Message } from "@/domain/entities/Message";
import { LoadConversationsUseCase } from "@/domain/usecases/chat/LoadConversationsUseCase";
import { SendMessageUseCase } from "@/domain/usecases/chat/SendMessageUseCase";
import { SubscribeToMessagesUseCase } from "@/domain/usecases/chat/SubscribeToMessagesUseCase";
import { FindOrCreateConversationUseCase } from "@/domain/usecases/chat/FindOrCreateConversationUseCase";

export function useChat(userId: string | undefined) {
  const { chatRepository } = useDependencies();
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);
  const unsubRef = useRef<(() => void) | null>(null);

  const loadConversations = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const useCase = new LoadConversationsUseCase(chatRepository);
      const result = await useCase.execute(userId);
      setConversations(result);
    } finally {
      setLoading(false);
    }
  }, [userId, chatRepository]);

  const loadMessages = useCallback(
    async (conversationId: string) => {
      setLoading(true);
      try {
        const msgs = await chatRepository.fetchMessages(conversationId);
        setMessages(msgs);
      } finally {
        setLoading(false);
      }
    },
    [chatRepository]
  );

  const sendMessage = useCallback(
    async (conversationId: string, content: string) => {
      if (!userId) throw new Error("User is not authenticated");
      const useCase = new SendMessageUseCase(chatRepository);
      await useCase.execute(conversationId, userId, content);
    },
    [chatRepository, userId],
  );

  const subscribeToConversation = useCallback(
    (conversationId: string) => {
      if (unsubRef.current) unsubRef.current();
      const useCase = new SubscribeToMessagesUseCase(chatRepository);
      unsubRef.current = useCase.execute(conversationId, (msg) => {
        setMessages((prev) => [...prev, msg]);
      });
    },
    [chatRepository]
  );

  const findOrCreateConversation = useCallback(
    async (otherUserId: string): Promise<Conversation> => {
      if (!userId) throw new Error("User is not authenticated");
      const useCase = new FindOrCreateConversationUseCase(chatRepository);
      const conversation = await useCase.execute(userId, otherUserId);
      setConversations((prev) =>
        prev.some((c) => c.id === conversation.id) ? prev : [conversation, ...prev],
      );
      return conversation;
    },
    [userId, chatRepository],
  );

  useEffect(() => {
    chatRepository.connect();
    return () => {
      if (unsubRef.current) unsubRef.current();
      chatRepository.disconnect();
    };
  }, [chatRepository]);

  return {
    conversations,
    messages,
    loading,
    loadConversations,
    loadMessages,
    sendMessage,
    subscribeToConversation,
    findOrCreateConversation,
  };
}

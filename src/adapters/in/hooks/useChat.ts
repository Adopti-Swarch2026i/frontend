import { useState, useCallback, useEffect, useRef } from "react";
import { useDependencies } from "@/context/DependencyContext";
import type { Conversation } from "@/domain/entities/Conversation";
import type { Message } from "@/domain/entities/Message";
import { LoadConversationsUseCase } from "@/domain/usecases/chat/LoadConversationsUseCase";
import { SendMessageUseCase } from "@/domain/usecases/chat/SendMessageUseCase";
import { SubscribeToMessagesUseCase } from "@/domain/usecases/chat/SubscribeToMessagesUseCase";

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
      const useCase = new SendMessageUseCase(chatRepository);
      await useCase.execute(conversationId, content);
    },
    [chatRepository]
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
  };
}

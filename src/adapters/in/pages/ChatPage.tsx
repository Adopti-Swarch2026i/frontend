import { useEffect, useState } from "react";
import { ConversationList } from "@/adapters/in/components/chat/ConversationList";
import { ChatWindow } from "@/adapters/in/components/chat/ChatWindow";
import { useAuth } from "@/adapters/in/hooks/useAuth";
import { useChat } from "@/adapters/in/hooks/useChat";

export function ChatPage() {
  const { user } = useAuth();
  const {
    conversations,
    messages,
    loading,
    loadConversations,
    loadMessages,
    sendMessage,
    subscribeToConversation,
  } = useChat(user?.id);
  const [activeConversationId, setActiveConversationId] = useState<string>();

  useEffect(() => {
    loadConversations();
  }, [loadConversations]);

  const handleSelectConversation = (conversationId: string) => {
    setActiveConversationId(conversationId);
    loadMessages(conversationId);
    subscribeToConversation(conversationId);
  };

  const handleSend = (content: string) => {
    if (activeConversationId) {
      sendMessage(activeConversationId, content);
    }
  };

  const activeConversation = conversations.find(
    (c) => c.id === activeConversationId
  );
  const participantName = activeConversation?.participantNames.find(
    (_, i) => activeConversation.participantIds[i] !== user?.id
  );

  return (
    <div className="h-[calc(100vh-8rem)] flex rounded-lg border overflow-hidden">
      <div className="w-80 flex-shrink-0">
        <ConversationList
          conversations={conversations}
          activeId={activeConversationId}
          currentUserId={user?.id ?? ""}
          onSelect={handleSelectConversation}
        />
      </div>
      <div className="flex-1">
        <ChatWindow
          messages={messages}
          currentUserId={user?.id ?? ""}
          loading={loading}
          participantName={participantName}
          onSend={handleSend}
        />
      </div>
    </div>
  );
}

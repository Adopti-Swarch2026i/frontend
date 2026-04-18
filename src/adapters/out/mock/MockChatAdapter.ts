import type { ChatRepository } from "@/domain/ports/out/ChatRepository";
import type { Conversation } from "@/domain/entities/Conversation";
import type { Message } from "@/domain/entities/Message";

const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: "conv-1",
    participantIds: ["mock-user-001", "user-1"],
    participantNames: ["Usuario Demo", "Juan Perez"],
    lastMessage: {
      id: "msg-3",
      conversationId: "conv-1",
      senderId: "user-1",
      senderName: "Juan Perez",
      content: "Creo que la vi en el parque de la 93!",
      timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
    },
    unreadCount: 2,
    createdAt: new Date(Date.now() - 3600000).toISOString(),
    updatedAt: new Date(Date.now() - 5 * 60000).toISOString(),
  },
  {
    id: "conv-2",
    participantIds: ["mock-user-001", "user-2"],
    participantNames: ["Usuario Demo", "Maria Lopez"],
    lastMessage: {
      id: "msg-6",
      conversationId: "conv-2",
      senderId: "mock-user-001",
      senderName: "Usuario Demo",
      content: "Gracias por reportar a Max, voy a pasar a verlo.",
      timestamp: new Date(Date.now() - 3600000).toISOString(),
    },
    unreadCount: 0,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 3600000).toISOString(),
  },
  {
    id: "conv-3",
    participantIds: ["mock-user-001", "user-3"],
    participantNames: ["Usuario Demo", "Pedro Rodriguez"],
    lastMessage: {
      id: "msg-9",
      conversationId: "conv-3",
      senderId: "user-3",
      senderName: "Pedro Rodriguez",
      content: "La encontre! Muchas gracias por la ayuda!",
      timestamp: new Date(Date.now() - 86400000).toISOString(),
    },
    unreadCount: 0,
    createdAt: new Date(Date.now() - 172800000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
  },
];

const MOCK_MESSAGES: Record<string, Message[]> = {
  "conv-1": [
    {
      id: "msg-1",
      conversationId: "conv-1",
      senderId: "mock-user-001",
      senderName: "Usuario Demo",
      content: "Hola Juan! Vi tu publicacion sobre Luna. Creo que la vi en el parque.",
      timestamp: new Date(Date.now() - 15 * 60000).toISOString(),
    },
    {
      id: "msg-2",
      conversationId: "conv-1",
      senderId: "user-1",
      senderName: "Juan Perez",
      content: "En serio?! Donde exactamente? Puedes enviarme la ubicacion?",
      timestamp: new Date(Date.now() - 10 * 60000).toISOString(),
    },
    {
      id: "msg-3",
      conversationId: "conv-1",
      senderId: "user-1",
      senderName: "Juan Perez",
      content: "Creo que la vi en el parque de la 93!",
      timestamp: new Date(Date.now() - 5 * 60000).toISOString(),
    },
  ],
  "conv-2": [
    {
      id: "msg-4",
      conversationId: "conv-2",
      senderId: "user-2",
      senderName: "Maria Lopez",
      content: "Hola! Encontre un Golden Retriever en el parque El Virrey. Sera tuyo?",
      timestamp: new Date(Date.now() - 2 * 3600000).toISOString(),
    },
    {
      id: "msg-5",
      conversationId: "conv-2",
      senderId: "mock-user-001",
      senderName: "Usuario Demo",
      content: "Se parece mucho! Tiene alguna marca?",
      timestamp: new Date(Date.now() - 1.5 * 3600000).toISOString(),
    },
    {
      id: "msg-6",
      conversationId: "conv-2",
      senderId: "mock-user-001",
      senderName: "Usuario Demo",
      content: "Gracias por reportar a Max, voy a pasar a verlo.",
      timestamp: new Date(Date.now() - 3600000).toISOString(),
    },
  ],
  "conv-3": [
    {
      id: "msg-7",
      conversationId: "conv-3",
      senderId: "mock-user-001",
      senderName: "Usuario Demo",
      content: "Hola Pedro, vi que perdiste a Rocky. Lo vi por Laureles hace poco.",
      timestamp: new Date(Date.now() - 2 * 86400000).toISOString(),
    },
    {
      id: "msg-8",
      conversationId: "conv-3",
      senderId: "user-3",
      senderName: "Pedro Rodriguez",
      content: "Muchas gracias! Voy a ir a buscarlo ahora mismo.",
      timestamp: new Date(Date.now() - 1.5 * 86400000).toISOString(),
    },
    {
      id: "msg-9",
      conversationId: "conv-3",
      senderId: "user-3",
      senderName: "Pedro Rodriguez",
      content: "La encontre! Muchas gracias por la ayuda!",
      timestamp: new Date(Date.now() - 86400000).toISOString(),
    },
  ],
};

let nextMsgId = 10;

export class MockChatAdapter implements ChatRepository {
  private messages = { ...MOCK_MESSAGES };
  private subscriptions: Array<{
    conversationId: string;
    callback: (msg: Message) => void;
  }> = [];

  async fetchConversations(_userId: string): Promise<Conversation[]> {
    await delay(300);
    return [...MOCK_CONVERSATIONS];
  }

  async fetchMessages(conversationId: string): Promise<Message[]> {
    await delay(200);
    return this.messages[conversationId] ?? [];
  }

  async createConversation(participantIds: string[]): Promise<Conversation> {
    await delay(200);
    const conv: Conversation = {
      id: `conv-${Date.now()}`,
      participantIds,
      participantNames: participantIds.map((id) =>
        id === "mock-user-001" ? "Usuario Demo" : `Usuario ${id}`
      ),
      unreadCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    return conv;
  }

  async sendMessage(
    conversationId: string,
    senderId: string,
    content: string,
  ): Promise<void> {
    const msg: Message = {
      id: `msg-${nextMsgId++}`,
      conversationId,
      senderId,
      senderName: "Usuario Demo",
      content,
      timestamp: new Date().toISOString(),
    };

    if (!this.messages[conversationId]) {
      this.messages[conversationId] = [];
    }
    this.messages[conversationId].push(msg);

    this.subscriptions
      .filter((s) => s.conversationId === conversationId)
      .forEach((s) => s.callback(msg));

    // Simular respuesta automatica despues de 1.5s
    setTimeout(() => {
      const reply: Message = {
        id: `msg-${nextMsgId++}`,
        conversationId,
        senderId: "user-1",
        senderName: "Juan Perez",
        content: this.getAutoReply(),
        timestamp: new Date().toISOString(),
      };
      this.messages[conversationId].push(reply);
      this.subscriptions
        .filter((s) => s.conversationId === conversationId)
        .forEach((s) => s.callback(reply));
    }, 1500);
  }

  subscribeToMessages(
    conversationId: string,
    callback: (message: Message) => void
  ): () => void {
    const sub = { conversationId, callback };
    this.subscriptions.push(sub);
    return () => {
      this.subscriptions = this.subscriptions.filter((s) => s !== sub);
    };
  }

  connect(): void {}
  disconnect(): void {}

  private getAutoReply(): string {
    const replies = [
      "Gracias por la informacion!",
      "Voy a estar pendiente, cualquier cosa te aviso.",
      "Excelente, me parece bien.",
      "Puedes enviarme mas detalles?",
      "Perfecto, coordino contigo entonces.",
    ];
    return replies[Math.floor(Math.random() * replies.length)];
  }
}

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

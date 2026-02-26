import type { Client, IMessage } from "@stomp/stompjs";
import type { Message } from "@/domain/entities/Message";

export class ChatWebSocketAdapter {
  constructor(private client: Client) {}

  connect(): void {
    if (!this.client.active) {
      this.client.activate();
    }
  }

  disconnect(): void {
    if (this.client.active) {
      this.client.deactivate();
    }
  }

  sendMessage(conversationId: string, content: string): void {
    this.client.publish({
      destination: "/app/chat.send",
      body: JSON.stringify({ conversationId, content }),
    });
  }

  subscribeToMessages(
    conversationId: string,
    callback: (message: Message) => void
  ): () => void {
    const subscription = this.client.subscribe(
      `/topic/chat/${conversationId}`,
      (stompMessage: IMessage) => {
        const message: Message = JSON.parse(stompMessage.body);
        callback(message);
      }
    );
    return () => subscription.unsubscribe();
  }
}

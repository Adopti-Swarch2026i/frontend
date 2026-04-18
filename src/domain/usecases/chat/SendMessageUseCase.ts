import type { ChatRepository } from "../../ports/out/ChatRepository";

export class SendMessageUseCase {
  constructor(private chatRepository: ChatRepository) {}

  async execute(
    conversationId: string,
    senderId: string,
    content: string,
  ): Promise<void> {
    const trimmed = content.trim();
    if (!trimmed) throw new Error("Message content is required");
    if (!senderId) throw new Error("senderId is required");
    return this.chatRepository.sendMessage(conversationId, senderId, trimmed);
  }
}

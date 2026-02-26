import type { ChatRepository } from "../../ports/out/ChatRepository";

export class SendMessageUseCase {
  constructor(private chatRepository: ChatRepository) {}

  async execute(conversationId: string, content: string): Promise<void> {
    return this.chatRepository.sendMessage(conversationId, content);
  }
}

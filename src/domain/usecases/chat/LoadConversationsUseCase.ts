import type { ChatRepository } from "../../ports/out/ChatRepository";
import type { Conversation } from "../../entities/Conversation";

export class LoadConversationsUseCase {
  constructor(private chatRepository: ChatRepository) {}

  async execute(userId: string): Promise<Conversation[]> {
    return this.chatRepository.fetchConversations(userId);
  }
}

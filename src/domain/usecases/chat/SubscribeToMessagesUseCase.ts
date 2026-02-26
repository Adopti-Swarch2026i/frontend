import type { ChatRepository } from "../../ports/out/ChatRepository";
import type { Message } from "../../entities/Message";

export class SubscribeToMessagesUseCase {
  constructor(private chatRepository: ChatRepository) {}

  execute(
    conversationId: string,
    callback: (message: Message) => void
  ): () => void {
    return this.chatRepository.subscribeToMessages(conversationId, callback);
  }
}

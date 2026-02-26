import type { AuthRepository } from "../../ports/out/AuthRepository";
import type { User } from "../../entities/User";

export class LoginUseCase {
  constructor(private authRepository: AuthRepository) {}

  async executeWithEmail(email: string, password: string): Promise<User> {
    return this.authRepository.signInWithEmail(email, password);
  }

  async executeWithGoogle(): Promise<User> {
    return this.authRepository.signInWithGoogle();
  }
}

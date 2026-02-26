import type { AuthRepository } from "../../ports/out/AuthRepository";
import type { User } from "../../entities/User";

export class RegisterUseCase {
  constructor(private authRepository: AuthRepository) {}

  async execute(
    email: string,
    password: string,
    displayName: string
  ): Promise<User> {
    return this.authRepository.signUp(email, password, displayName);
  }
}

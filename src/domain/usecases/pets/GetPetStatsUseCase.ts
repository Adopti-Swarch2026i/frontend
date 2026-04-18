import type { PetRepository } from "../../ports/out/PetRepository";

export interface PetStats {
  totalLost: number;
  totalFound: number;
  totalReunited: number;
}

export class GetPetStatsUseCase {
  constructor(private petRepository: PetRepository) {}

  async execute(): Promise<PetStats> {
    return this.petRepository.getStats();
  }
}

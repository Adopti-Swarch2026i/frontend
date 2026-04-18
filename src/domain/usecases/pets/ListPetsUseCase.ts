import type { PetRepository } from "../../ports/out/PetRepository";
import type { PaginatedPets, PetFilters } from "../../ports/in/PetPort";

export class ListPetsUseCase {
  constructor(private petRepository: PetRepository) {}

  async execute(filters?: PetFilters): Promise<PaginatedPets> {
    return this.petRepository.findAll(filters);
  }
}

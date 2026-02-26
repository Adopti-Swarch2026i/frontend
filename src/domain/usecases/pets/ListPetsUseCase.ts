import type { PetRepository } from "../../ports/out/PetRepository";
import type { Pet } from "../../entities/Pet";
import type { PetFilters } from "../../ports/in/PetPort";

export class ListPetsUseCase {
  constructor(private petRepository: PetRepository) {}

  async execute(filters?: PetFilters): Promise<Pet[]> {
    return this.petRepository.findAll(filters);
  }
}

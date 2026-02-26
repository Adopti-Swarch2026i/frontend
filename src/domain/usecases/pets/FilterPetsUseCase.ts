import type { Pet } from "../../entities/Pet";
import type { PetFilters } from "../../ports/in/PetPort";

export class FilterPetsUseCase {
  execute(pets: Pet[], filters: PetFilters): Pet[] {
    return pets.filter((pet) => {
      if (filters.status && pet.status !== filters.status) return false;
      if (filters.species && pet.species !== filters.species) return false;
      if (
        filters.city &&
        !pet.city.toLowerCase().includes(filters.city.toLowerCase())
      )
        return false;
      if (filters.search) {
        const term = filters.search.toLowerCase();
        return (
          pet.name.toLowerCase().includes(term) ||
          pet.description.toLowerCase().includes(term) ||
          pet.breed.toLowerCase().includes(term)
        );
      }
      return true;
    });
  }
}

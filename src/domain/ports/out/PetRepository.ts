import type { Pet } from "../../entities/Pet";
import type { PaginatedPets, PetFilters } from "../in/PetPort";
import type {
  CreateReportInput,
  UpdateReportInput,
} from "../../entities/Report";

export interface PetRepository {
  findAll(filters?: PetFilters): Promise<PaginatedPets>;
  findById(id: string): Promise<Pet>;
  create(input: CreateReportInput): Promise<Pet>;
  update(input: UpdateReportInput): Promise<Pet>;
  delete(id: string): Promise<void>;
  getStats(): Promise<{
    totalLost: number;
    totalFound: number;
    totalReunited: number;
  }>;
}

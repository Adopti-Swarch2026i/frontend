import type { Pet } from "../../entities/Pet";
import type { PetFilters } from "../in/PetPort";
import type {
  CreateReportInput,
  UpdateReportInput,
} from "../../entities/Report";

export interface PetRepository {
  findAll(filters?: PetFilters): Promise<Pet[]>;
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

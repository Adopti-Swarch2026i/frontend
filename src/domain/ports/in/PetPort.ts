import type { Pet } from "../../entities/Pet";
import type { CreateReportInput, UpdateReportInput } from "../../entities/Report";

export interface PetFilters {
  status?: "lost" | "found";
  species?: string;
  city?: string;
  search?: string;
  reporterId?: string;
}

export interface PetStats {
  totalLost: number;
  totalFound: number;
  totalReunited: number;
}

export interface PetPort {
  listPets(filters?: PetFilters): Promise<Pet[]>;
  getPetById(id: string): Promise<Pet>;
  createReport(input: CreateReportInput): Promise<Pet>;
  updateReport(input: UpdateReportInput): Promise<Pet>;
  deleteReport(id: string): Promise<void>;
  getStats(): Promise<PetStats>;
}

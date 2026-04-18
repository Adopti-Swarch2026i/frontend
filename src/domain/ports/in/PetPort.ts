import type { Pet, PetStatus } from "../../entities/Pet";
import type { CreateReportInput, UpdateReportInput } from "../../entities/Report";

export interface PetFilters {
  status?: PetStatus;
  species?: string;
  city?: string;
  search?: string;
  reporterId?: string;
  page?: number;
  pageSize?: number;
}

export interface PaginatedPets {
  results: Pet[];
  total: number;
  page: number;
  pageSize: number;
}

export interface PetStats {
  totalLost: number;
  totalFound: number;
  totalReunited: number;
}

export interface PetPort {
  listPets(filters?: PetFilters): Promise<PaginatedPets>;
  getPetById(id: string): Promise<Pet>;
  createReport(input: CreateReportInput): Promise<Pet>;
  updateReport(input: UpdateReportInput): Promise<Pet>;
  deleteReport(id: string): Promise<void>;
  getStats(): Promise<PetStats>;
}

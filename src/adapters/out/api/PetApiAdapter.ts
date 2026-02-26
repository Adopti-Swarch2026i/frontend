import type { AxiosInstance } from "axios";
import type { PetRepository } from "@/domain/ports/out/PetRepository";
import type { Pet } from "@/domain/entities/Pet";
import type { PetFilters } from "@/domain/ports/in/PetPort";
import type {
  CreateReportInput,
  UpdateReportInput,
} from "@/domain/entities/Report";

export class PetApiAdapter implements PetRepository {
  constructor(private http: AxiosInstance) {}

  async findAll(filters?: PetFilters): Promise<Pet[]> {
    const params: Record<string, string> = {};
    if (filters?.status) params.status = filters.status;
    if (filters?.species) params.species = filters.species;
    if (filters?.city) params.city = filters.city;
    if (filters?.search) params.search = filters.search;
    const { data } = await this.http.get<Pet[]>("/pets", { params });
    return data;
  }

  async findById(id: string): Promise<Pet> {
    const { data } = await this.http.get<Pet>(`/pets/${id}`);
    return data;
  }

  async create(input: CreateReportInput): Promise<Pet> {
    const formData = new FormData();
    Object.entries(input).forEach(([key, value]) => {
      if (key === "images" && Array.isArray(value)) {
        value.forEach((file: File) => formData.append("images", file));
      } else if (value !== undefined) {
        formData.append(key, String(value));
      }
    });
    const { data } = await this.http.post<Pet>("/pets", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return data;
  }

  async update(input: UpdateReportInput): Promise<Pet> {
    const { id, ...rest } = input;
    const { data } = await this.http.put<Pet>(`/pets/${id}`, rest);
    return data;
  }

  async delete(id: string): Promise<void> {
    await this.http.delete(`/pets/${id}`);
  }

  async getStats(): Promise<{
    totalLost: number;
    totalFound: number;
    totalReunited: number;
  }> {
    const { data } = await this.http.get("/pets/stats");
    return data;
  }
}

import { useState, useCallback } from "react";
import { useDependencies } from "@/context/DependencyContext";
import type { Pet } from "@/domain/entities/Pet";
import type { PetFilters } from "@/domain/ports/in/PetPort";
import type { CreateReportInput } from "@/domain/entities/Report";
import { ListPetsUseCase } from "@/domain/usecases/pets/ListPetsUseCase";
import { GetPetDetailUseCase } from "@/domain/usecases/pets/GetPetDetailUseCase";
import { CreateReportUseCase } from "@/domain/usecases/pets/CreateReportUseCase";

export function usePets() {
  const { petRepository } = useDependencies();
  const [pets, setPets] = useState<Pet[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const listPets = useCallback(
    async (filters?: PetFilters) => {
      setLoading(true);
      setError(null);
      try {
        const useCase = new ListPetsUseCase(petRepository);
        const result = await useCase.execute(filters);
        setPets(result);
        return result;
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Error al cargar mascotas"
        );
        return [];
      } finally {
        setLoading(false);
      }
    },
    [petRepository]
  );

  const getPetById = useCallback(
    async (id: string): Promise<Pet | null> => {
      setLoading(true);
      setError(null);
      try {
        const useCase = new GetPetDetailUseCase(petRepository);
        return await useCase.execute(id);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Error al cargar mascota"
        );
        return null;
      } finally {
        setLoading(false);
      }
    },
    [petRepository]
  );

  const createReport = useCallback(
    async (input: CreateReportInput): Promise<Pet | null> => {
      setLoading(true);
      setError(null);
      try {
        const useCase = new CreateReportUseCase(petRepository);
        return await useCase.execute(input);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Error al crear reporte"
        );
        return null;
      } finally {
        setLoading(false);
      }
    },
    [petRepository]
  );

  return { pets, loading, error, listPets, getPetById, createReport };
}

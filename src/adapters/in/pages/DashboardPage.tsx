import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PetGrid } from "@/adapters/in/components/pets/PetGrid";
import { PetFilters } from "@/adapters/in/components/pets/PetFilters";
import { usePets } from "@/adapters/in/hooks/usePets";
import { ROUTES } from "@/config/routes";
import type { PetFilters as PetFiltersType } from "@/domain/ports/in/PetPort";

export function DashboardPage() {
  const { pets, loading, listPets } = usePets();
  const [filters, setFilters] = useState<PetFiltersType>({});

  useEffect(() => {
    listPets(filters);
  }, [filters, listPets]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">
          Mascotas Perdidas y Encontradas
        </h1>
        <Link to={ROUTES.CREATE_REPORT}>
          <Button className="gap-2">
            <Plus className="h-4 w-4" />
            Reportar Mascota
          </Button>
        </Link>
      </div>

      <PetFilters filters={filters} onChange={setFilters} />
      <PetGrid pets={pets} loading={loading} />
    </div>
  );
}

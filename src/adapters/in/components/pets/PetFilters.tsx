import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import type { PetFilters as PetFiltersType } from "@/domain/ports/in/PetPort";

interface PetFiltersProps {
  filters: PetFiltersType;
  onChange: (filters: PetFiltersType) => void;
}

export function PetFilters({ filters, onChange }: PetFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3 p-4 bg-muted/50 rounded-xl animate-fade-in">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Buscar por nombre, raza..."
          className="pl-9"
          value={filters.search ?? ""}
          onChange={(e) =>
            onChange({ ...filters, search: e.target.value || undefined })
          }
        />
      </div>

      <div className="flex gap-2">
        <select
          className="flex h-10 rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors"
          value={filters.status ?? "all"}
          onChange={(e) =>
            onChange({
              ...filters,
              status:
                e.target.value === "all"
                  ? undefined
                  : (e.target.value as "lost" | "found"),
            })
          }
        >
          <option value="all">Todas</option>
          <option value="lost">Perdidas</option>
          <option value="found">Encontradas</option>
        </select>

        <select
          className="flex h-10 rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-colors"
          value={filters.species ?? "all"}
          onChange={(e) =>
            onChange({
              ...filters,
              species:
                e.target.value === "all" ? undefined : e.target.value,
            })
          }
        >
          <option value="all">Todas las especies</option>
          <option value="dog">Perro</option>
          <option value="cat">Gato</option>
          <option value="bird">Ave</option>
          <option value="other">Otro</option>
        </select>

        <Input
          placeholder="Ciudad"
          className="w-32"
          value={filters.city ?? ""}
          onChange={(e) =>
            onChange({ ...filters, city: e.target.value || undefined })
          }
        />
      </div>
    </div>
  );
}

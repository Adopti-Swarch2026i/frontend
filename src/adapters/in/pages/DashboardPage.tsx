import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ImageAutoSlider, type SliderItem } from "@/components/ui/image-auto-slider";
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

  const lostCount = pets.filter((p) => p.status === "lost").length;
  const foundCount = pets.filter((p) => p.status === "found").length;

  const fallbackItems: SliderItem[] = [
    { imageUrl: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&fit=crop", petId: "", name: "Perro" },
    { imageUrl: "https://images.unsplash.com/photo-1574158622682-e40e69881006?w=600&fit=crop", petId: "", name: "Gato" },
    { imageUrl: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&fit=crop", petId: "", name: "Perros" },
    { imageUrl: "https://images.unsplash.com/photo-1561037404-61cd46aa615b?w=600&fit=crop", petId: "", name: "Perro" },
    { imageUrl: "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=600&fit=crop", petId: "", name: "Perro" },
    { imageUrl: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=600&fit=crop", petId: "", name: "Gato" },
    { imageUrl: "https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=600&fit=crop", petId: "", name: "Gato" },
    { imageUrl: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&fit=crop", petId: "", name: "Perro" },
    { imageUrl: "https://images.unsplash.com/photo-1596854407944-bf87f6fdd49e?w=600&fit=crop", petId: "", name: "Perro" },
    { imageUrl: "https://images.unsplash.com/photo-1537151625747-768eb6cf92b2?w=600&fit=crop", petId: "", name: "Perro" },
  ];

  const sliderItems = useMemo<SliderItem[]>(() => {
    const fromPets = pets.flatMap((p) =>
      p.imageUrls.filter(Boolean).map((url) => ({
        imageUrl: url,
        petId: p.id,
        name: p.name,
      })),
    );
    return fromPets.length > 0 ? fromPets : fallbackItems;
  }, [pets]);

  return (
    <div className="space-y-8">
      {/* Hero banner */}
      <div className="rounded-2xl bg-secondary paw-bg-pattern px-6 py-8 md:px-10 md:py-10 animate-fade-in">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6">
          <div className="space-y-2">
            <h1 className="font-heading text-3xl md:text-4xl font-bold text-foreground leading-tight">
              Mascotas perdidas y encontradas
            </h1>
            <p className="text-muted-foreground text-sm md:text-base max-w-md">
              Juntos podemos ayudar a reunir familias con sus mascotas.
            </p>

            {!loading && pets.length > 0 && (
              <div className="flex items-center gap-4 pt-1">
                <span
                  className="text-sm font-semibold"
                  style={{ color: "hsl(var(--status-lost))" }}
                >
                  {lostCount} {lostCount === 1 ? "perdida" : "perdidas"}
                </span>
                <span className="text-muted-foreground/40" aria-hidden="true">
                  ·
                </span>
                <span
                  className="text-sm font-semibold"
                  style={{ color: "hsl(var(--status-found))" }}
                >
                  {foundCount} {foundCount === 1 ? "encontrada" : "encontradas"}
                </span>
              </div>
            )}
          </div>

          <Link to={ROUTES.CREATE_REPORT} className="shrink-0">
            <Button size="lg" className="gap-2 shadow-sm w-full sm:w-auto">
              <Plus className="h-4 w-4" aria-hidden="true" />
              Reportar mascota
            </Button>
          </Link>
        </div>
      </div>

      {/* Slider de mascotas reportadas */}
      <ImageAutoSlider items={sliderItems} />

      <PetFilters filters={filters} onChange={setFilters} />
      <PetGrid pets={pets} loading={loading} />
    </div>
  );
}

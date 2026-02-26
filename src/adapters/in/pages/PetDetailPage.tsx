import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PetDetailView } from "@/adapters/in/components/pets/PetDetailView";
import { LoadingSpinner } from "@/adapters/in/components/shared/LoadingSpinner";
import { usePets } from "@/adapters/in/hooks/usePets";
import { ROUTES } from "@/config/routes";
import type { Pet } from "@/domain/entities/Pet";

export function PetDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { getPetById, loading } = usePets();
  const [pet, setPet] = useState<Pet | null>(null);

  useEffect(() => {
    if (id) {
      getPetById(id).then((p) => setPet(p));
    }
  }, [id, getPetById]);

  const handleContact = () => {
    navigate(ROUTES.CHAT);
  };

  if (loading) {
    return (
      <div className="flex justify-center py-12">
        <LoadingSpinner size={40} />
      </div>
    );
  }

  if (!pet) {
    return (
      <div className="text-center py-12">
        <h2 className="text-xl font-semibold">Mascota no encontrada</h2>
        <Link to={ROUTES.DASHBOARD}>
          <Button variant="link">Volver al dashboard</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Link to={ROUTES.DASHBOARD}>
        <Button variant="ghost" className="gap-2">
          <ArrowLeft className="h-4 w-4" />
          Volver al dashboard
        </Button>
      </Link>
      <PetDetailView pet={pet} onContact={handleContact} />
    </div>
  );
}

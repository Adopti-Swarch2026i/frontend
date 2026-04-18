import { useCallback, useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { PetDetailView } from "@/adapters/in/components/pets/PetDetailView";
import { LoadingSpinner } from "@/adapters/in/components/shared/LoadingSpinner";
import { useAuth } from "@/adapters/in/hooks/useAuth";
import { useChatContext } from "@/context/ChatContext";
import { usePets } from "@/adapters/in/hooks/usePets";
import { ROUTES } from "@/config/routes";
import type { Pet } from "@/domain/entities/Pet";

export function PetDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { getPetById, loading } = usePets();
  const { findOrCreateConversation } = useChatContext();
  const [pet, setPet] = useState<Pet | null>(null);
  const [contactError, setContactError] = useState<string | null>(null);
  const [contactLoading, setContactLoading] = useState(false);

  useEffect(() => {
    if (id) {
      getPetById(id).then((p) => setPet(p));
    }
  }, [id, getPetById]);

  const handleContact = useCallback(async () => {
    if (!pet || !user) return;
    setContactError(null);
    setContactLoading(true);
    try {
      const conversation = await findOrCreateConversation(pet.reporterId);
      navigate(
        ROUTES.CHAT_CONVERSATION.replace(":conversationId", conversation.id),
      );
    } catch (err) {
      setContactError(
        err instanceof Error
          ? err.message
          : "No se pudo abrir la conversación",
      );
    } finally {
      setContactLoading(false);
    }
  }, [pet, user, findOrCreateConversation, navigate]);

  if (loading) {
    return (
      <div className="flex justify-center py-20">
        <LoadingSpinner size={32} />
      </div>
    );
  }

  if (!pet) {
    return (
      <div className="py-20 text-center">
        <h2 className="font-heading text-2xl font-bold text-foreground">
          Mascota no encontrada
        </h2>
        <Link
          to={ROUTES.DASHBOARD}
          className="inline-flex items-center gap-1 mt-4 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Volver
        </Link>
      </div>
    );
  }

  return (
    <div className="animate-fade-in">
      {/* Back link */}
      <Link
        to={ROUTES.DASHBOARD}
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6 cursor-pointer"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        Volver
      </Link>

      <PetDetailView
        pet={pet}
        onContact={handleContact}
        contactLoading={contactLoading}
        contactError={contactError}
      />
    </div>
  );
}

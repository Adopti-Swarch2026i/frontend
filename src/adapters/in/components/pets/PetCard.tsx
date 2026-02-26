import { Link } from "react-router-dom";
import { MapPin, Clock } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { StatusBadge } from "./StatusBadge";
import type { Pet } from "@/domain/entities/Pet";
import { formatDistanceToNow } from "@/lib/utils";

interface PetCardProps {
  pet: Pet;
}

const speciesLabels: Record<string, string> = {
  dog: "Perro",
  cat: "Gato",
  bird: "Ave",
  other: "Otro",
};

export function PetCard({ pet }: PetCardProps) {
  return (
    <Link to={`/pets/${pet.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
        <div className="aspect-square relative overflow-hidden">
          <img
            src={pet.imageUrls[0] ?? "/placeholder-pet.svg"}
            alt={pet.name}
            className="object-cover w-full h-full"
          />
          <div className="absolute top-2 left-2">
            <StatusBadge status={pet.status} />
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg truncate">{pet.name}</h3>
          <p className="text-sm text-muted-foreground capitalize">
            {speciesLabels[pet.species] ?? pet.species}
            {pet.breed && ` - ${pet.breed}`}
          </p>
          <div className="flex items-center gap-1 mt-2 text-sm text-muted-foreground">
            <MapPin className="h-3 w-3" />
            <span className="truncate">{pet.city}</span>
          </div>
          <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
            <Clock className="h-3 w-3" />
            <span>{formatDistanceToNow(pet.createdAt)}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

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
      <Card className="overflow-hidden rounded-xl hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer border-border/50">
        <div className="aspect-square relative overflow-hidden">
          <img
            src={pet.imageUrls[0] ?? "/placeholder-pet.svg"}
            alt={pet.name}
            className="object-cover w-full h-full"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "/placeholder-pet.svg";
            }}
          />
          <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/20 to-transparent" />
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

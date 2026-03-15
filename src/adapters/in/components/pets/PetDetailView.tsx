import { MapPin, Calendar, User, Phone, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { StatusBadge } from "./StatusBadge";
import type { Pet } from "@/domain/entities/Pet";

interface PetDetailViewProps {
  pet: Pet;
  onContact: () => void;
}

const speciesLabels: Record<string, string> = {
  dog: "Perro",
  cat: "Gato",
  bird: "Ave",
  other: "Otro",
};

export function PetDetailView({ pet, onContact }: PetDetailViewProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div className="space-y-4">
        <div className="aspect-square rounded-xl overflow-hidden bg-muted shadow-lg">
          <img
            src={pet.imageUrls[0] ?? "/placeholder-pet.svg"}
            alt={pet.name}
            className="object-cover w-full h-full"
          />
        </div>
        {pet.imageUrls.length > 1 && (
          <div className="grid grid-cols-4 gap-2">
            {pet.imageUrls.slice(1).map((url, i) => (
              <div
                key={i}
                className="aspect-square rounded-md overflow-hidden bg-muted"
              >
                <img src={url} alt="" className="object-cover w-full h-full" />
              </div>
            ))}
          </div>
        )}
      </div>

      <Card className="animate-fade-in-up">
        <CardContent className="p-6 space-y-4">
          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl font-bold">{pet.name}</h1>
              <p className="text-muted-foreground">
                {speciesLabels[pet.species] ?? pet.species}
                {pet.breed && ` - ${pet.breed}`}
              </p>
            </div>
            <StatusBadge status={pet.status} />
          </div>

          <Separator />

          <div className="space-y-3">
            {pet.color && (
              <div className="flex items-center gap-2 text-sm">
                <span className="font-medium w-20">Color:</span>
                <span>{pet.color}</span>
              </div>
            )}
            {pet.age && (
              <div className="flex items-center gap-2 text-sm">
                <span className="font-medium w-20">Edad:</span>
                <span>{pet.age}</span>
              </div>
            )}
          </div>

          <Separator />

          <div className="space-y-3">
            <div className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-muted-foreground" />
              <span>
                {pet.location}, {pet.city}
              </span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span>
                {new Date(pet.date).toLocaleDateString("es-CO", {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </span>
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="font-semibold mb-2">Descripcion</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {pet.description}
            </p>
          </div>

          <Separator />

          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm">
              <User className="h-4 w-4 text-muted-foreground" />
              <span>
                Reportado por: <strong>{pet.reporterName}</strong>
              </span>
            </div>
            {pet.contactPhone && (
              <div className="flex items-center gap-2 text-sm">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <span>{pet.contactPhone}</span>
              </div>
            )}
          </div>

          <Button
            onClick={onContact}
            className="w-full gap-2 bg-accent text-accent-foreground hover:bg-accent/90"
            size="lg"
          >
            <Heart className="h-4 w-4" />
            Contactar al {pet.status === "lost" ? "dueno" : "reportante"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

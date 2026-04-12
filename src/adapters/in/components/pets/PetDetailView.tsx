import { MapPin, Calendar, User, Phone, MessageCircle } from "lucide-react";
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

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label?: string;
  value: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-2.5 text-sm">
      <span className="mt-0.5 text-muted-foreground shrink-0" aria-hidden="true">
        {icon}
      </span>
      <span className="text-foreground">
        {label && <span className="text-muted-foreground mr-1">{label}</span>}
        {value}
      </span>
    </div>
  );
}

export function PetDetailView({ pet, onContact }: PetDetailViewProps) {
  const speciesLabel = speciesLabels[pet.species] ?? pet.species;
  const subtitle = pet.breed ? `${speciesLabel} · ${pet.breed}` : speciesLabel;
  const contactLabel =
    pet.status === "lost" ? "Contactar al dueño" : "Contactar al reportante";

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* ── Gallery ────────────────────────────────────────── */}
      <div className="space-y-3">
        <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-muted shadow-lg">
          <img
            src={pet.imageUrls[0] ?? "/placeholder-pet.svg"}
            alt={`Foto de ${pet.name}, ${speciesLabel}`}
            className="object-cover w-full h-full"
          />
        </div>
        {pet.imageUrls.length > 1 && (
          <div className="grid grid-cols-4 gap-2">
            {pet.imageUrls.slice(1).map((url, i) => (
              <div
                key={i}
                className="aspect-square rounded-lg overflow-hidden bg-muted"
              >
                <img
                  src={url}
                  alt={`Foto adicional ${i + 2} de ${pet.name}`}
                  className="object-cover w-full h-full"
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Info card ──────────────────────────────────────── */}
      <Card className="animate-fade-in-up shadow-sm">
        <CardContent className="p-6 space-y-5">
          {/* Header */}
          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="font-heading text-2xl font-bold text-foreground leading-tight">
                {pet.name}
              </h1>
              <p className="text-muted-foreground text-sm mt-0.5">{subtitle}</p>
            </div>
            <StatusBadge status={pet.status} />
          </div>

          <Separator />

          {/* Characteristics */}
          {(pet.color || pet.age) && (
            <>
              <div className="grid grid-cols-2 gap-3">
                {pet.color && (
                  <div className="bg-muted/60 rounded-lg px-3 py-2.5">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium mb-0.5">
                      Color
                    </p>
                    <p className="text-sm font-medium text-foreground capitalize">
                      {pet.color}
                    </p>
                  </div>
                )}
                {pet.age && (
                  <div className="bg-muted/60 rounded-lg px-3 py-2.5">
                    <p className="text-xs text-muted-foreground uppercase tracking-wide font-medium mb-0.5">
                      Edad
                    </p>
                    <p className="text-sm font-medium text-foreground">{pet.age}</p>
                  </div>
                )}
              </div>
              <Separator />
            </>
          )}

          {/* Location & date */}
          <div className="space-y-2.5">
            <InfoRow
              icon={<MapPin className="h-4 w-4" />}
              value={`${pet.location}, ${pet.city}`}
            />
            <InfoRow
              icon={<Calendar className="h-4 w-4" />}
              value={new Date(pet.date).toLocaleDateString("es-CO", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            />
          </div>

          <Separator />

          {/* Description */}
          <div>
            <h3 className="font-heading font-semibold text-sm text-foreground mb-2">
              Descripción
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {pet.description}
            </p>
          </div>

          <Separator />

          {/* Reporter */}
          <div className="space-y-2">
            <InfoRow
              icon={<User className="h-4 w-4" />}
              label="Reportado por:"
              value={<strong>{pet.reporterName}</strong>}
            />
            {pet.contactPhone && (
              <InfoRow
                icon={<Phone className="h-4 w-4" />}
                value={pet.contactPhone}
              />
            )}
          </div>

          {/* CTA */}
          <Button
            onClick={onContact}
            className="w-full gap-2"
            size="lg"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            {contactLabel}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

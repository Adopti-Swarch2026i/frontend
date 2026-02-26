import { Badge } from "@/components/ui/badge";
import type { PetStatus } from "@/domain/entities/Pet";

interface StatusBadgeProps {
  status: PetStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <Badge
      variant={status === "lost" ? "destructive" : "default"}
      className="uppercase text-xs"
    >
      {status === "lost" ? "Perdida" : "Encontrada"}
    </Badge>
  );
}

import { Badge } from "@/components/ui/badge";
import type { PetStatus } from "@/domain/entities/Pet";

interface StatusBadgeProps {
  status: PetStatus;
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const isLost = status === "lost";

  return (
    <Badge
      className={`uppercase text-xs rounded-full gap-1.5 ${
        isLost
          ? "bg-[hsl(var(--warning))] text-[hsl(var(--warning-foreground))] hover:bg-[hsl(var(--warning))]/90"
          : "bg-primary text-primary-foreground hover:bg-primary/90"
      }`}
    >
      {isLost && (
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-current opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-current" />
        </span>
      )}
      {isLost ? "Perdida" : "Encontrada"}
    </Badge>
  );
}

import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ROUTES } from "@/config/routes";

export function NotFoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <h1 className="text-6xl font-bold text-muted-foreground">404</h1>
        <h2 className="text-xl font-semibold">Pagina no encontrada</h2>
        <p className="text-muted-foreground">
          La pagina que buscas no existe o fue movida.
        </p>
        <Link to={ROUTES.DASHBOARD}>
          <Button className="gap-2">
            <Home className="h-4 w-4" />
            Ir al inicio
          </Button>
        </Link>
      </div>
    </div>
  );
}

import { useState } from "react";
import { Navigate } from "react-router-dom";
import { PawPrint } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { GifPlaceholder } from "@/components/ui/GifPlaceholder";
import { GoogleSignInButton } from "@/adapters/in/components/auth/GoogleSignInButton";
import { useAuth } from "@/adapters/in/hooks/useAuth";
import { ROUTES } from "@/config/routes";

export function LoginPage() {
  const { user, loginWithGoogle } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (user) return <Navigate to={ROUTES.DASHBOARD} replace />;

  const handleGoogle = async () => {
    setError(null);
    setLoading(true);
    try {
      await loginWithGoogle();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al iniciar sesión con Google");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen flex">
      <section className="hidden lg:flex flex-1 items-center justify-center bg-secondary/30 relative overflow-hidden animate-slide-in-left">
        <div className="absolute inset-0 paw-bg-pattern" aria-hidden="true" />
        <div className="relative text-center space-y-6 p-8">
          <GifPlaceholder label="GIF de mascota" className="w-64 h-64 mx-auto" />
          <h2 className="text-3xl font-bold">PetFinder</h2>
          <p className="text-muted-foreground max-w-sm">
            Ayuda a reunir mascotas perdidas con sus familias. Reporta, busca y
            conecta con tu comunidad.
          </p>
        </div>
      </section>

      <section className="flex-1 flex items-center justify-center p-8">
        <Card className="w-full max-w-sm animate-fade-in-up">
          <CardContent className="pt-8 pb-8 space-y-6">
            <header className="flex flex-col items-center gap-3 text-center">
              <PawPrint className="h-10 w-10 text-primary" />
              <h1 className="text-2xl font-bold">Bienvenido a PetFinder</h1>
              <p className="text-sm text-muted-foreground">
                Inicia sesión para reportar y buscar mascotas
              </p>
            </header>

            <GoogleSignInButton onClick={handleGoogle} loading={loading} />

            {error && (
              <p role="alert" className="text-sm text-destructive text-center">
                {error}
              </p>
            )}
          </CardContent>
        </Card>
      </section>
    </main>
  );
}

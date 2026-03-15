import { Navigate } from "react-router-dom";
import { PawPrint } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { GifPlaceholder } from "@/components/ui/GifPlaceholder";
import { RegisterForm } from "@/adapters/in/components/auth/RegisterForm";
import { useAuth } from "@/adapters/in/hooks/useAuth";
import { ROUTES } from "@/config/routes";

export function RegisterPage() {
  const { user, register, loginWithGoogle } = useAuth();

  if (user) return <Navigate to={ROUTES.DASHBOARD} replace />;

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex flex-1 items-center justify-center bg-secondary/30 relative overflow-hidden animate-slide-in-left">
        <div className="absolute inset-0 paw-bg-pattern" />
        <div className="relative text-center space-y-6 p-8">
          <GifPlaceholder
            label="GIF de mascota"
            className="w-64 h-64 mx-auto"
          />
          <h2 className="text-3xl font-bold">PetFinder</h2>
          <p className="text-muted-foreground max-w-sm">
            Unete a la comunidad que ayuda a reunir mascotas perdidas con sus
            familias.
          </p>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-8">
        <Card className="w-full max-w-md animate-fade-in-up">
          <CardContent className="pt-6">
            <div className="lg:hidden flex justify-center mb-6">
              <PawPrint className="h-12 w-12 text-primary" />
            </div>
            <RegisterForm
              onSubmit={register}
              onGoogleSignIn={loginWithGoogle}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

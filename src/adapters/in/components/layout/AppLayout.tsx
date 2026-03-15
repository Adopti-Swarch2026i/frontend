import { Outlet, Navigate } from "react-router-dom";
import { Navbar } from "./Navbar";
import { useAuth } from "@/adapters/in/hooks/useAuth";
import { LoadingSpinner } from "../shared/LoadingSpinner";
import { ROUTES } from "@/config/routes";

export function AppLayout() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size={48} />
      </div>
    );
  }

  if (!user) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container py-6 animate-fade-in">
        <Outlet />
      </main>
    </div>
  );
}

import { useNavigate } from "react-router-dom";
import { ReportForm } from "@/adapters/in/components/pets/ReportForm";
import { usePets } from "@/adapters/in/hooks/usePets";
import { ROUTES } from "@/config/routes";
import type { CreateReportInput } from "@/domain/entities/Report";

export function CreateReportPage() {
  const navigate = useNavigate();
  const { createReport, loading } = usePets();

  const handleSubmit = async (data: CreateReportInput) => {
    const result = await createReport(data);
    if (result) {
      navigate(ROUTES.DASHBOARD);
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Reportar Mascota</h1>
      <ReportForm
        onSubmit={handleSubmit}
        onCancel={() => navigate(ROUTES.DASHBOARD)}
        loading={loading}
      />
    </div>
  );
}

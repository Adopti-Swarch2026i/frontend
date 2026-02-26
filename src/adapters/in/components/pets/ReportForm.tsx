import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { CreateReportInput } from "@/domain/entities/Report";

const reportSchema = z.object({
  name: z.string().min(1, "Nombre requerido"),
  species: z.enum(["dog", "cat", "bird", "other"]),
  breed: z.string(),
  color: z.string().min(1, "Color requerido"),
  age: z.string(),
  description: z.string().min(10, "Minimo 10 caracteres"),
  status: z.enum(["lost", "found"]),
  location: z.string().min(1, "Ubicacion requerida"),
  city: z.string().min(1, "Ciudad requerida"),
  date: z.string().min(1, "Fecha requerida"),
  contactPhone: z.string().optional(),
});

type ReportFormData = z.infer<typeof reportSchema>;

interface ReportFormProps {
  onSubmit: (data: CreateReportInput) => Promise<void>;
  onCancel: () => void;
  loading?: boolean;
}

export function ReportForm({ onSubmit, onCancel, loading }: ReportFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ReportFormData>({
    resolver: zodResolver(reportSchema),
    defaultValues: {
      status: "lost",
      species: "dog",
      breed: "",
      age: "",
      date: new Date().toISOString().split("T")[0],
    },
  });

  const handleFormSubmit = async (data: ReportFormData) => {
    await onSubmit({ ...data, images: [] });
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      className="space-y-6 max-w-2xl mx-auto"
    >
      <div className="space-y-2">
        <Label>Tipo de reporte</Label>
        <div className="flex gap-4">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value="lost"
              {...register("status")}
              className="accent-primary"
            />
            <span>Perdida</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value="found"
              {...register("status")}
              className="accent-primary"
            />
            <span>Encontrada</span>
          </label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Nombre</Label>
          <Input
            id="name"
            placeholder="Nombre de la mascota"
            {...register("name")}
          />
          {errors.name && (
            <p className="text-sm text-destructive">{errors.name.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="species">Especie</Label>
          <select
            id="species"
            {...register("species")}
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <option value="dog">Perro</option>
            <option value="cat">Gato</option>
            <option value="bird">Ave</option>
            <option value="other">Otro</option>
          </select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="breed">Raza</Label>
          <Input
            id="breed"
            placeholder="Labrador, Siames..."
            {...register("breed")}
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="color">Color</Label>
          <Input
            id="color"
            placeholder="Negro, blanco..."
            {...register("color")}
          />
          {errors.color && (
            <p className="text-sm text-destructive">{errors.color.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="age">Edad aproximada</Label>
          <Input id="age" placeholder="2 anos" {...register("age")} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="date">Fecha</Label>
          <Input id="date" type="date" {...register("date")} />
          {errors.date && (
            <p className="text-sm text-destructive">{errors.date.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="location">Ubicacion</Label>
          <Input
            id="location"
            placeholder="Barrio, direccion..."
            {...register("location")}
          />
          {errors.location && (
            <p className="text-sm text-destructive">
              {errors.location.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="city">Ciudad</Label>
          <Input
            id="city"
            placeholder="Bogota, Medellin..."
            {...register("city")}
          />
          {errors.city && (
            <p className="text-sm text-destructive">{errors.city.message}</p>
          )}
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Descripcion</Label>
        <Textarea
          id="description"
          placeholder="Describe la mascota, circunstancias, senas particulares..."
          rows={4}
          {...register("description")}
        />
        {errors.description && (
          <p className="text-sm text-destructive">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="contactPhone">Telefono de contacto (opcional)</Label>
        <Input
          id="contactPhone"
          placeholder="+57 300 123 4567"
          {...register("contactPhone")}
        />
      </div>

      <div className="flex justify-end gap-4">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={loading}>
          {loading ? "Publicando..." : "Publicar Reporte"}
        </Button>
      </div>
    </form>
  );
}

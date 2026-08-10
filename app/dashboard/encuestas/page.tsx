import { PageHeader } from "@/components/ui/PageHeader";
import { EncuestasListado } from "@/components/pages/EncuestasListado";
import { ENCUESTAS } from "@/lib/mock-data";
import { requireRole } from "@/lib/auth-server";

export default async function EncuestasPage() {
  await requireRole(["coordinador"]);
  return (
    <div>
      <PageHeader
        title="Listado de Encuestas Realizadas"
        description="Medición y seguimiento de la encuesta de percepción de convivencia y seguridad en el territorio."
      />
      <EncuestasListado data={ENCUESTAS} />
    </div>
  );
}

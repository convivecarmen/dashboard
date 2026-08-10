import { PageHeader } from "@/components/ui/PageHeader";
import { TalleresListado } from "@/components/pages/TalleresListado";
import { TALLERES } from "@/lib/mock-data";
import { requireRole } from "@/lib/auth-server";

export default async function TalleresPage() {
  await requireRole(["coordinador"]);
  return (
    <div>
      <PageHeader
        title="Talleres Realizados"
        description="Medición y registro de actividades formativas en el territorio."
      />
      <TalleresListado data={TALLERES} />
    </div>
  );
}

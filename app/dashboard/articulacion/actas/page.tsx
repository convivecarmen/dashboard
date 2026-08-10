import { PageHeader } from "@/components/ui/PageHeader";
import { ActasComite } from "@/components/pages/ActasComite";
import { ACTAS } from "@/lib/mock-data";

export default function ActasPage() {
  return (
    <div>
      <PageHeader
        title="Actas del Comité de Convivencia"
        description="Registro de las sesiones del comité y los acuerdos pactados entre instituciones."
      />
      <ActasComite data={ACTAS} />
    </div>
  );
}

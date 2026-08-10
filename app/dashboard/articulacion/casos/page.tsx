import { PageHeader } from "@/components/ui/PageHeader";
import { CasosRemitidos } from "@/components/pages/CasosRemitidos";
import { CASOS_REMITIDOS } from "@/lib/mock-data";

export default function CasosRemitidosPage() {
  return (
    <div>
      <PageHeader
        title="Casos Remitidos a Otras Entidades"
        description="Trazabilidad de alertas tempranas y casos de mediación remitidos a instituciones."
      />
      <CasosRemitidos data={CASOS_REMITIDOS} />
    </div>
  );
}

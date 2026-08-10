import { PageHeader } from "@/components/ui/PageHeader";
import { CargaSiedcoView } from "@/components/pages/CargaSiedco";
import { CARGAS_SIEDCO } from "@/lib/mock-data";

export default function SiedcoPage() {
  return (
    <div>
      <PageHeader
        title="Carga de Datos SIEDCO"
        description="Comparendos por riñas y ruido reportados por la Policía Nacional (Ley 1801)."
      />
      <CargaSiedcoView data={CARGAS_SIEDCO} />
    </div>
  );
}

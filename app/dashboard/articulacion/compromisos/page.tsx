import { PageHeader } from "@/components/ui/PageHeader";
import { MatrizCompromisos } from "@/components/pages/MatrizCompromisos";
import { COMPROMISOS } from "@/lib/mock-data";

export default function CompromisosPage() {
  return (
    <div>
      <PageHeader
        title="Matriz de Compromisos Interinstitucionales"
        description="Seguimiento a los compromisos adquiridos por cada institución en las mesas de articulación."
      />
      <MatrizCompromisos data={COMPROMISOS} />
    </div>
  );
}

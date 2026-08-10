import { PageHeader } from "@/components/ui/PageHeader";
import { MediacionListado } from "@/components/pages/MediacionListado";
import { CASOS_MEDIACION } from "@/lib/mock-data";

export default function MediacionPage() {
  return (
    <div>
      <PageHeader
        title="Casos de Mediación Comunitaria"
        description="Registro y seguimiento de la resolución de conflictos en el territorio."
      />
      <MediacionListado data={CASOS_MEDIACION} />
    </div>
  );
}

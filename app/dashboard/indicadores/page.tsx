import { PageHeader } from "@/components/ui/PageHeader";
import { IndicadoresDashboard } from "@/components/pages/IndicadoresDashboard";

export default function IndicadoresPage() {
  return (
    <div>
      <PageHeader
        title="Dashboard de Indicadores"
        description="¿Dónde están los problemas? ¿Qué estamos haciendo? ¿Está funcionando?"
      />
      <IndicadoresDashboard />
    </div>
  );
}

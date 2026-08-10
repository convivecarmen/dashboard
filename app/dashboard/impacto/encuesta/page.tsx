import { PageHeader } from "@/components/ui/PageHeader";
import { KpiCard } from "@/components/ui/KpiCard";
import { FilterBar, Select } from "@/components/ui/Form";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { RESULTADOS_ENCUESTA } from "@/lib/mock-data";
import { IconShieldCheck } from "@/components/icons";

export default function ResultadosEncuestaPage() {
  const { indicadores, rondas, rondaActual } = RESULTADOS_ENCUESTA;
  const hasData = indicadores.some((i) => i.actual > 0 || i.anterior > 0);

  return (
    <div>
      <PageHeader
        title="Resultados de Encuesta de Percepción"
        description="Vista de solo lectura de los agregados de la Encuesta de Convivencia y Seguridad Ciudadana."
      />

      <FilterBar>
        <Select defaultValue={rondaActual}>
          {rondas.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </Select>
        <Select defaultValue="Todas las zonas">
          <option>Todas las zonas</option>
          <option>Casco urbano</option>
          <option>Zona rural</option>
        </Select>
      </FilterBar>

      {!hasData ? (
        <Card>
          <EmptyState
            icon={IconShieldCheck}
            title="Aún no hay rondas de encuesta registradas"
            description="Cuando se cargue la línea base de la Encuesta de Convivencia y Seguridad Ciudadana, sus indicadores agregados aparecerán aquí."
          />
        </Card>
      ) : (
        <>
          <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {indicadores.map((ind) => {
              const delta = ind.actual - ind.anterior;
              const trend =
                ind.anterior > 0
                  ? Math.round((delta / ind.anterior) * 100 * 10) / 10
                  : 0;
              return (
                <KpiCard
                  key={ind.label}
                  label={ind.label}
                  value={ind.actual}
                  suffix="%"
                  icon={IconShieldCheck}
                  trend={trend}
                  trendLabel={`vs. línea base (${ind.anterior}%)`}
                  helpText={
                    ind.anterior === 0 ? "Sin ronda anterior para comparar" : undefined
                  }
                />
              );
            })}
          </div>

          <Card>
            <CardHeader
              title="Comparativo por ronda"
              subtitle={`Línea base vs. ${rondaActual}`}
            />
            <CardBody>
              <div className="flex flex-col gap-5">
                {indicadores.map((ind) => (
                  <div key={ind.label}>
                    <div className="mb-1.5 flex items-center justify-between text-xs">
                      <span className="text-text-secondary">{ind.label}</span>
                      <span className="text-text-tertiary">
                        {ind.anterior}% →{" "}
                        <span className="font-medium text-text-primary">
                          {ind.actual}%
                        </span>
                      </span>
                    </div>
                    <div className="relative h-3 w-full overflow-hidden rounded-full bg-surface-3">
                      <div
                        className="absolute inset-y-0 left-0 rounded-full bg-text-tertiary/40"
                        style={{ width: `${ind.anterior}%` }}
                      />
                      <div
                        className="absolute inset-y-0 left-0 rounded-full bg-brand"
                        style={{ width: `${ind.actual}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-5 flex items-center gap-4 text-xs text-text-tertiary">
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-text-tertiary/40" /> Línea
                  base
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-brand" /> {rondaActual}
                </span>
              </div>
            </CardBody>
          </Card>
        </>
      )}
    </div>
  );
}

"use client";

import { Tabs } from "@/components/ui/Tabs";
import { Card, CardBody, CardHeader } from "@/components/ui/Card";
import { KpiCard } from "@/components/ui/KpiCard";
import { Select } from "@/components/ui/Form";
import { HorizontalBars } from "@/components/charts/HorizontalBars";
import { GoalBars } from "@/components/charts/GoalBars";
import { LineChart } from "@/components/charts/LineChart";
import { Gauge } from "@/components/charts/Gauge";
import { GoogleMap } from "@/components/charts/GoogleMap";
import {
  ALERTAS_MAPA,
  BARRIOS_Y_VEREDAS,
  BRECHA_PERCEPCION,
  COBERTURA_PEDAGOGICA,
  COMPARENDOS_MENSUALES,
  EFICIENCIA_INSTITUCIONAL,
  INTERVENCIONES_MAPA,
  TERMOMETRO,
  TIPOLOGIA_CONFLICTO,
} from "@/lib/mock-data";
import {
  IconHandshake,
  IconLayers,
  IconUsers,
} from "@/components/icons";

function TransversalFilter() {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-3 rounded-xl border border-border bg-surface-2 px-4 py-3">
      <span className="text-xs font-medium text-text-tertiary">Filtrar por:</span>
      <Select defaultValue="Todas las zonas">
        <option>Todas las zonas</option>
        {BARRIOS_Y_VEREDAS.map((b) => (
          <option key={b}>{b}</option>
        ))}
      </Select>
      <Select defaultValue="Últimos 6 meses">
        <option>Últimos 30 días</option>
        <option>Últimos 6 meses</option>
        <option>Año actual</option>
      </Select>
    </div>
  );
}

function TermometroTab() {
  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      <div className="rounded-2xl border border-border bg-surface-2 p-6 text-center">
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
          <IconHandshake className="h-5 w-5" />
        </span>
        <p className="mt-4 text-4xl font-semibold text-text-primary">
          {TERMOMETRO.tasaResolucionComunitaria}%
        </p>
        <p className="mt-1 text-sm font-medium text-text-secondary">
          Tasa de Resolución Comunitaria
        </p>
        <p className="mt-1 text-xs text-text-tertiary">
          Conflictos resueltos por diálogo vecinal, sin intervención policial
        </p>
        {TERMOMETRO.tasaResolucionComunitariaTendencia !== 0 ? (
          <p className="mt-3 text-xs font-medium text-brand">
            +{TERMOMETRO.tasaResolucionComunitariaTendencia}% vs. mes anterior
          </p>
        ) : (
          <p className="mt-3 text-xs text-text-tertiary">Sin datos del mes anterior</p>
        )}
      </div>

      <div className="rounded-2xl border border-border bg-surface-2 p-6 text-center">
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-accent-blue-soft text-accent-blue">
          <IconLayers className="h-5 w-5" />
        </span>
        <p className="mt-4 text-4xl font-semibold text-text-primary">
          {TERMOMETRO.indiceApropiacionEspacio}
        </p>
        <p className="mt-1 text-sm font-medium text-text-secondary">
          Índice de Apropiación del Espacio
        </p>
        <p className="mt-1 text-xs text-text-tertiary">
          Actividades comunitarias autónomas realizadas este mes
        </p>
        {TERMOMETRO.indiceApropiacionEspacioTendencia !== 0 ? (
          <p className="mt-3 text-xs font-medium text-brand">
            +{TERMOMETRO.indiceApropiacionEspacioTendencia}% vs. mes anterior
          </p>
        ) : (
          <p className="mt-3 text-xs text-text-tertiary">Sin datos del mes anterior</p>
        )}
      </div>

      <div className="rounded-2xl border border-border bg-surface-2 p-6 text-center">
        <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-warning-soft text-warning">
          <IconUsers className="h-5 w-5" />
        </span>
        <p className="mt-4 text-4xl font-semibold text-text-primary">
          {TERMOMETRO.casosGestionados}
        </p>
        <p className="mt-1 text-sm font-medium text-text-secondary">
          Casos Gestionados
        </p>
        <p className="mt-1 text-xs text-text-tertiary">
          Total de ciudadanos atendidos por las rutas del programa
        </p>
        {TERMOMETRO.casosGestionadosTendencia !== 0 ? (
          <p className="mt-3 text-xs font-medium text-brand">
            +{TERMOMETRO.casosGestionadosTendencia}% vs. mes anterior
          </p>
        ) : (
          <p className="mt-3 text-xs text-text-tertiary">Sin datos del mes anterior</p>
        )}
      </div>
    </div>
  );
}

function MapaCalorTab() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader
            title="Mapa de Calor Territorial"
            subtitle="Casco urbano y zona rural de El Carmen de Bolívar"
          />
          <CardBody>
            <GoogleMap alertas={ALERTAS_MAPA} intervenciones={INTERVENCIONES_MAPA} />
          </CardBody>
        </Card>
      </div>
      <Card>
        <CardHeader
          title="Tipología de Conflictividad"
          subtitle="Detonantes reportados por barrio"
        />
        <CardBody>
          <HorizontalBars items={TIPOLOGIA_CONFLICTO} />
        </CardBody>
      </Card>
    </div>
  );
}

function EficienciaTab() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader
            title="Cobertura Pedagógica"
            subtitle="Población alcanzada vs. meta, por segmento"
          />
          <CardBody>
            <GoalBars items={COBERTURA_PEDAGOGICA} />
          </CardBody>
        </Card>
      </div>
      <div className="flex flex-col gap-5">
        <KpiCard
          label="Tiempo medio de respuesta institucional"
          value={EFICIENCIA_INSTITUCIONAL.tiempoMedioRespuestaDias}
          suffix="días"
          trend={EFICIENCIA_INSTITUCIONAL.tiempoMedioRespuestaTendencia}
          trendLabel="vs. mes anterior"
          helpText={
            EFICIENCIA_INSTITUCIONAL.tiempoMedioRespuestaTendencia === 0
              ? "Sin casos remitidos aún"
              : undefined
          }
        />
        <KpiCard
          label="Cumplimiento de compromisos"
          value={EFICIENCIA_INSTITUCIONAL.cumplimientoCompromisos}
          suffix="%"
          helpText="Tareas ejecutadas en mesas de articulación"
        />
      </div>
    </div>
  );
}

function ImpactoTab() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card>
          <CardHeader
            title="Evolución de Comportamientos Contrarios a la Convivencia"
            subtitle="Comparendos policiales por riñas y ruido (Ley 1801) · mensual"
          />
          <CardBody>
            <LineChart points={COMPARENDOS_MENSUALES.map((c) => ({ label: c.mes, value: c.valor }))} tone="brand" />
          </CardBody>
        </Card>
      </div>
      <Card>
        <CardHeader
          title="Brecha de Percepción"
          subtitle="% de ciudadanos que se sienten seguros vs. meta anual"
        />
        <CardBody>
          <Gauge value={BRECHA_PERCEPCION.actual} goal={BRECHA_PERCEPCION.meta} label="seguridad percibida" />
        </CardBody>
      </Card>
    </div>
  );
}

export function IndicadoresDashboard() {
  return (
    <div>
      <TransversalFilter />
      <Tabs
        tabs={[
          { id: "termometro", label: "Termómetro de Convivencia", content: <TermometroTab /> },
          { id: "mapa", label: "Mapa de Calor Territorial", content: <MapaCalorTab /> },
          { id: "eficiencia", label: "Eficiencia Institucional", content: <EficienciaTab /> },
          { id: "impacto", label: "Impacto en Seguridad Municipal", content: <ImpactoTab /> },
        ]}
      />
    </div>
  );
}

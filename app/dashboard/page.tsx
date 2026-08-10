import Link from "next/link";
import { cookies } from "next/headers";
import { AUTH_COOKIE, isValidRole } from "@/lib/auth";
import { ROLES } from "@/lib/types";
import { KpiCard } from "@/components/ui/KpiCard";
import { PageHeader } from "@/components/ui/PageHeader";
import {
  CASOS_REMITIDOS,
  HOME_KPIS,
  TALLERES,
  TERMOMETRO,
} from "@/lib/mock-data";
import {
  IconBarChart,
  IconBuilding,
  IconChevronRight,
  IconClipboard,
  IconGraduationCap,
  IconHandshake,
} from "@/components/icons";
import { StatusBadge } from "@/components/ui/Badge";

const GREETINGS: Record<string, string> = {
  coordinador: "Buen día",
  institucional: "Buen día",
  autoridad: "Buen día",
};

export default async function DashboardHomePage() {
  const cookieStore = await cookies();
  const role = cookieStore.get(AUTH_COOKIE)?.value;
  const roleInfo = isValidRole(role) ? ROLES.find((r) => r.id === role) : undefined;
  const pendientes = CASOS_REMITIDOS.filter((c) => c.estado === "Pendiente");

  return (
    <div>
      <PageHeader
        title={role ? GREETINGS[role] : "Bienvenido"}
        description={`Este es el resumen general del programa · ${
          roleInfo?.label ?? ""
        }`}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Encuestas registradas"
          value={HOME_KPIS.encuestasRegistradas.toLocaleString("es-CO")}
          icon={IconClipboard}
          helpText="Total acumulado, línea base"
        />
        <KpiCard
          label="Talleres este mes"
          value={HOME_KPIS.talleresEsteMes}
          icon={IconGraduationCap}
          helpText={`${TALLERES.filter((t) => t.estado === "Completado").length} completados`}
        />
        <KpiCard
          label="Casos de mediación activos"
          value={HOME_KPIS.casosMediacionActivos}
          icon={IconHandshake}
          helpText="En proceso de resolución"
        />
        <KpiCard
          label="Alertas pendientes"
          value={HOME_KPIS.alertasPendientes}
          icon={IconBuilding}
          helpText="Sin atención institucional"
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Link
          href="/dashboard/indicadores"
          className="group flex flex-col justify-between rounded-2xl border border-border bg-surface-2 p-5 transition-colors hover:border-brand/40"
        >
          <div>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <IconBarChart className="h-5 w-5" />
            </span>
            <p className="mt-4 text-sm font-semibold text-text-primary">
              Ver Dashboard de Indicadores
            </p>
            <p className="mt-1 text-xs text-text-tertiary">
              Termómetro de convivencia, mapa de calor, eficiencia e impacto
              en seguridad municipal.
            </p>
          </div>
          <span className="mt-4 flex items-center gap-1 text-xs font-medium text-brand">
            Ir al dashboard
            <IconChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>

        <Link
          href="/dashboard/articulacion/casos"
          className="group flex flex-col justify-between rounded-2xl border border-border bg-surface-2 p-5 transition-colors hover:border-brand/40"
        >
          <div>
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-danger-soft text-danger">
              <IconBuilding className="h-5 w-5" />
            </span>
            <p className="mt-4 text-sm font-semibold text-text-primary">
              Revisar casos remitidos
            </p>
            <p className="mt-1 text-xs text-text-tertiary">
              {pendientes.length} caso(s) esperando atención institucional.
            </p>
          </div>
          <span className="mt-4 flex items-center gap-1 text-xs font-medium text-brand">
            Ir a casos remitidos
            <IconChevronRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>

        <div className="rounded-2xl border border-border bg-surface-2 p-5">
          <p className="text-sm font-semibold text-text-primary">
            Termómetro de convivencia
          </p>
          <div className="mt-4 flex flex-col gap-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Resolución comunitaria</span>
              <StatusBadge status={`${TERMOMETRO.tasaResolucionComunitaria}%`} variant="success" />
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Apropiación del espacio</span>
              <span className="font-medium text-text-primary">
                {TERMOMETRO.indiceApropiacionEspacio} act./mes
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Casos gestionados</span>
              <span className="font-medium text-text-primary">
                {TERMOMETRO.casosGestionados}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

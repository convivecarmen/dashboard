import { EmptyState } from "@/components/ui/EmptyState";
import { IconGraduationCap } from "@/components/icons";

export function GoalBars({
  items,
}: {
  items: { grupo: string; meta: number; alcanzado: number }[];
}) {
  if (items.length === 0) {
    return (
      <EmptyState
        icon={IconGraduationCap}
        title="Sin metas de cobertura configuradas"
        description="Aún no hay talleres ni segmentos de población definidos."
        compact
      />
    );
  }

  return (
    <div className="flex flex-col gap-5">
      {items.map((item) => {
        const pct = item.meta > 0 ? Math.min(100, Math.round((item.alcanzado / item.meta) * 100)) : 0;
        return (
          <div key={item.grupo}>
            <div className="mb-1.5 flex items-center justify-between text-xs">
              <span className="text-text-secondary">{item.grupo}</span>
              <span className="font-medium text-text-primary">
                {item.alcanzado} / {item.meta}{" "}
                <span className="text-text-tertiary">({pct}%)</span>
              </span>
            </div>
            <div className="relative h-3 w-full overflow-hidden rounded-full bg-surface-3">
              <div
                className="h-full rounded-full bg-brand"
                style={{ width: `${pct}%` }}
              />
              <div className="absolute inset-y-0 right-0 w-0.5 bg-text-primary/60" />
            </div>
          </div>
        );
      })}
    </div>
  );
}

import { EmptyState } from "@/components/ui/EmptyState";
import { IconBarChart } from "@/components/icons";

export function HorizontalBars({
  items,
}: {
  items: { label: string; value: number }[];
}) {
  if (items.length === 0) {
    return (
      <EmptyState
        icon={IconBarChart}
        title="Sin datos de conflictividad"
        description="Aún no se han registrado casos que permitan calcular esta distribución."
        compact
      />
    );
  }

  const max = Math.max(...items.map((i) => i.value), 1);
  return (
    <div className="flex flex-col gap-3.5">
      {items.map((item) => (
        <div key={item.label}>
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="text-text-secondary">{item.label}</span>
            <span className="font-medium text-text-primary">{item.value}%</span>
          </div>
          <div className="h-2.5 w-full overflow-hidden rounded-full bg-surface-3">
            <div
              className="h-full rounded-full bg-accent-blue"
              style={{ width: `${(item.value / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}

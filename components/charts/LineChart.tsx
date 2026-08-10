import { EmptyState } from "@/components/ui/EmptyState";
import { IconBarChart } from "@/components/icons";

export function LineChart({
  points,
  tone = "brand",
}: {
  points: { label: string; value: number }[];
  tone?: "brand" | "danger";
}) {
  if (points.length === 0) {
    return (
      <EmptyState
        icon={IconBarChart}
        title="Sin comparendos cargados"
        description="Carga datos de SIEDCO para ver la evolución mensual."
        compact
      />
    );
  }

  const width = 600;
  const height = 220;
  const padTop = 24;
  const padBottom = 30;
  const padX = 16;
  const innerW = width - padX * 2;
  const innerH = height - padTop - padBottom;

  const values = points.map((p) => p.value);
  const yMax = Math.max(...values) * 1.2;
  const yMin = 0;

  const coords = points.map((p, i) => {
    const x = padX + (i / (points.length - 1)) * innerW;
    const y = padTop + innerH - ((p.value - yMin) / (yMax - yMin)) * innerH;
    return { x, y, ...p };
  });

  const linePath = coords
    .map((c, i) => `${i === 0 ? "M" : "L"} ${c.x} ${c.y}`)
    .join(" ");

  const areaPath = `${linePath} L ${coords[coords.length - 1].x} ${padTop + innerH} L ${coords[0].x} ${padTop + innerH} Z`;

  const strokeColor = tone === "brand" ? "var(--brand)" : "var(--danger)";
  const gradId = `lineGradient-${tone}`;
  const gridLines = [0, 0.25, 0.5, 0.75, 1];

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="w-full">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={strokeColor} stopOpacity={0.35} />
          <stop offset="100%" stopColor={strokeColor} stopOpacity={0} />
        </linearGradient>
      </defs>

      {gridLines.map((g) => (
        <line
          key={g}
          x1={padX}
          x2={width - padX}
          y1={padTop + innerH * g}
          y2={padTop + innerH * g}
          stroke="var(--border)"
          strokeDasharray="3 4"
        />
      ))}

      <path d={areaPath} fill={`url(#${gradId})`} stroke="none" />
      <path
        d={linePath}
        fill="none"
        stroke={strokeColor}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {coords.map((c, i) => (
        <g key={c.label}>
          <circle cx={c.x} cy={c.y} r={4} fill={strokeColor} />
          {(i === 0 || i === coords.length - 1) && (
            <text
              x={c.x}
              y={c.y - 12}
              textAnchor={i === 0 ? "start" : "end"}
              className="fill-text-primary"
              style={{ fontSize: 12, fontWeight: 600 }}
            >
              {c.value}
            </text>
          )}
          <text
            x={c.x}
            y={height - 8}
            textAnchor="middle"
            className="fill-text-tertiary"
            style={{ fontSize: 11 }}
          >
            {c.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

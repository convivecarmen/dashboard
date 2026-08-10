function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad) };
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, startAngle);
  const end = polarToCartesian(cx, cy, r, endAngle);
  const largeArcFlag = Math.abs(startAngle - endAngle) <= 180 ? 0 : 1;
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArcFlag} 1 ${end.x} ${end.y}`;
}

export function Gauge({
  value,
  goal,
  label,
}: {
  value: number;
  goal: number;
  label?: string;
}) {
  const cx = 110;
  const cy = 105;
  const r = 85;
  const valueAngle = 180 - (Math.min(value, 100) / 100) * 180;
  const goalAngle = 180 - (Math.min(goal, 100) / 100) * 180;
  const goalPoint = polarToCartesian(cx, cy, r + 12, goalAngle);
  const goalPointInner = polarToCartesian(cx, cy, r - 12, goalAngle);
  const gap = value >= goal ? 0 : goal - value;

  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 220 130" className="w-full max-w-[280px]">
        <path
          d={describeArc(cx, cy, r, 180, 0)}
          fill="none"
          stroke="var(--surface-3)"
          strokeWidth={16}
          strokeLinecap="round"
        />
        <path
          d={describeArc(cx, cy, r, 180, valueAngle)}
          fill="none"
          stroke="var(--brand)"
          strokeWidth={16}
          strokeLinecap="round"
        />
        <line
          x1={goalPointInner.x}
          y1={goalPointInner.y}
          x2={goalPoint.x}
          y2={goalPoint.y}
          stroke="var(--text-primary)"
          strokeWidth={3}
          strokeLinecap="round"
        />
        <text
          x={cx}
          y={cy - 8}
          textAnchor="middle"
          className="fill-text-primary"
          style={{ fontSize: 34, fontWeight: 600 }}
        >
          {value}%
        </text>
        <text
          x={cx}
          y={cy + 16}
          textAnchor="middle"
          className="fill-text-tertiary"
          style={{ fontSize: 11 }}
        >
          {label ?? "actual"}
        </text>
      </svg>
      <div className="mt-1 flex items-center gap-4 text-xs">
        <span className="flex items-center gap-1.5 text-text-secondary">
          <span className="h-2 w-2 rounded-full bg-brand" /> Actual: {value}%
        </span>
        <span className="flex items-center gap-1.5 text-text-secondary">
          <span className="h-2.5 w-0.5 rounded-full bg-text-primary" /> Meta: {goal}%
        </span>
      </div>
      {goal === 0 && value === 0 ? (
        <p className="mt-1 text-xs text-text-tertiary">Sin meta definida aún</p>
      ) : gap > 0 ? (
        <p className="mt-1 text-xs text-text-tertiary">
          Faltan <span className="font-medium text-warning">{gap} pts</span> para
          alcanzar la meta anual
        </p>
      ) : (
        <p className="mt-1 text-xs text-brand">Meta anual alcanzada</p>
      )}
    </div>
  );
}

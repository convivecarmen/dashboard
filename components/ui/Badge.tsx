type Variant = "success" | "warning" | "danger" | "info" | "neutral";

const VARIANT_CLASSES: Record<Variant, string> = {
  success: "bg-brand-soft text-brand ring-1 ring-inset ring-brand/25",
  warning: "bg-warning-soft text-warning ring-1 ring-inset ring-warning/25",
  danger: "bg-danger-soft text-danger ring-1 ring-inset ring-danger/25",
  info: "bg-accent-blue-soft text-accent-blue ring-1 ring-inset ring-accent-blue/25",
  neutral: "bg-surface-3 text-text-secondary ring-1 ring-inset ring-border-strong",
};

const STATUS_VARIANT: Record<string, Variant> = {
  Completa: "success",
  Completado: "success",
  Cumplido: "success",
  Atendido: "success",
  Activo: "success",
  "Resuelto sin escalar": "success",
  "En proceso": "warning",
  Pendiente: "warning",
  Programado: "warning",
  Incompleta: "danger",
  Vencido: "danger",
  Escalado: "danger",
  Inactivo: "danger",
};

export function StatusBadge({
  status,
  variant,
}: {
  status: string;
  variant?: Variant;
}) {
  const resolved = variant ?? STATUS_VARIANT[status] ?? "neutral";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap ${VARIANT_CLASSES[resolved]}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />
      {status}
    </span>
  );
}

export function Pill({
  children,
  variant = "neutral",
}: {
  children: React.ReactNode;
  variant?: Variant;
}) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium whitespace-nowrap ${VARIANT_CLASSES[variant]}`}
    >
      {children}
    </span>
  );
}

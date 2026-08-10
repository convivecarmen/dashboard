import type { ComponentType } from "react";
import type { IconProps } from "@/components/icons";
import { IconClipboard } from "@/components/icons";

export function EmptyState({
  title = "Aún no hay datos registrados",
  description,
  icon: Icon = IconClipboard,
  compact = false,
}: {
  title?: string;
  description?: string;
  icon?: ComponentType<IconProps>;
  compact?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 text-center ${
        compact ? "py-8" : "py-16"
      }`}
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-surface-3 text-text-tertiary">
        <Icon className="h-4.5 w-4.5" />
      </span>
      <p className="text-sm font-medium text-text-secondary">{title}</p>
      {description ? (
        <p className="max-w-xs text-xs text-text-tertiary">{description}</p>
      ) : null}
    </div>
  );
}

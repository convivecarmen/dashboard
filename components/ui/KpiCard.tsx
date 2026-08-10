import type { ComponentType } from "react";
import type { IconProps } from "@/components/icons";
import { IconTrendDown, IconTrendUp } from "@/components/icons";

export function KpiCard({
  label,
  value,
  suffix,
  trend,
  trendLabel,
  icon: Icon,
  helpText,
}: {
  label: string;
  value: string | number;
  suffix?: string;
  trend?: number;
  trendLabel?: string;
  icon?: ComponentType<IconProps>;
  helpText?: string;
}) {
  const positive = (trend ?? 0) >= 0;
  return (
    <div className="rounded-2xl border border-border bg-surface-2 p-5">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-text-secondary">{label}</p>
        {Icon ? (
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
            <Icon className="h-4.5 w-4.5" />
          </span>
        ) : null}
      </div>
      <p className="mt-3 text-3xl font-semibold tracking-tight text-text-primary">
        {value}
        {suffix ? (
          <span className="ml-1 text-lg font-medium text-text-tertiary">
            {suffix}
          </span>
        ) : null}
      </p>
      {trend !== undefined && trend !== 0 ? (
        <div className="mt-2 flex items-center gap-1.5 text-xs">
          <span
            className={`inline-flex items-center gap-1 font-medium ${
              positive ? "text-brand" : "text-danger"
            }`}
          >
            {positive ? (
              <IconTrendUp className="h-3.5 w-3.5" />
            ) : (
              <IconTrendDown className="h-3.5 w-3.5" />
            )}
            {positive ? "+" : ""}
            {trend}%
          </span>
          <span className="text-text-tertiary">
            {trendLabel ?? "vs. periodo anterior"}
          </span>
        </div>
      ) : helpText ? (
        <p className="mt-2 text-xs text-text-tertiary">{helpText}</p>
      ) : null}
    </div>
  );
}

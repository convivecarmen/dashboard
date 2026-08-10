import type { ButtonHTMLAttributes, ComponentType } from "react";
import type { IconProps } from "@/components/icons";

type Variant = "primary" | "secondary" | "ghost";

const VARIANT_CLASSES: Record<Variant, string> = {
  primary:
    "bg-brand text-[#04241c] hover:bg-brand-strong shadow-[0_0_0_1px_rgba(38,217,177,0.35)]",
  secondary:
    "bg-surface-3 text-text-primary border border-border-strong hover:bg-surface-3/70",
  ghost: "text-text-secondary hover:bg-surface-3 hover:text-text-primary",
};

export function Button({
  children,
  variant = "primary",
  icon: Icon,
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  icon?: ComponentType<IconProps>;
}) {
  return (
    <button
      className={`inline-flex h-9 items-center gap-1.5 rounded-lg px-3.5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${VARIANT_CLASSES[variant]} ${className}`}
      {...props}
    >
      {Icon ? <Icon className="h-4 w-4" /> : null}
      {children}
    </button>
  );
}

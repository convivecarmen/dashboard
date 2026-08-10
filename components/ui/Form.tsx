import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes } from "react";
import { IconSearch } from "@/components/icons";

export function Select({
  children,
  className = "",
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={`h-9 rounded-lg border border-border bg-surface-3 px-3 text-sm text-text-primary outline-none transition-colors focus:border-brand/60 ${className}`}
      {...props}
    >
      {children}
    </select>
  );
}

export function SearchInput({
  placeholder = "Buscar...",
  className = "",
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="relative">
      <IconSearch className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-text-tertiary" />
      <input
        placeholder={placeholder}
        className={`h-9 w-full rounded-lg border border-border bg-surface-3 pl-9 pr-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-tertiary focus:border-brand/60 ${className}`}
        {...props}
      />
    </div>
  );
}

export function Input({
  className = "",
  ...props
}: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={`h-9 w-full rounded-lg border border-border bg-surface-3 px-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-tertiary focus:border-brand/60 ${className}`}
      {...props}
    />
  );
}

export function Label({ children }: { children: ReactNode }) {
  return (
    <label className="mb-1.5 block text-xs font-medium text-text-secondary">
      {children}
    </label>
  );
}

export function FilterBar({ children }: { children: ReactNode }) {
  return (
    <div className="mb-5 flex flex-wrap items-center gap-3">{children}</div>
  );
}

import type { ReactNode } from "react";

export function Table({
  children,
  footer,
}: {
  children: ReactNode;
  footer?: ReactNode;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[720px] border-collapse text-sm">
          {children}
        </table>
      </div>
      {footer}
    </div>
  );
}

export function THead({ children }: { children: ReactNode }) {
  return (
    <thead>
      <tr className="border-b border-border bg-surface-3/60 text-left text-xs font-medium uppercase tracking-wide text-text-tertiary">
        {children}
      </tr>
    </thead>
  );
}

export function Th({
  children,
  align = "left",
}: {
  children: ReactNode;
  align?: "left" | "right" | "center";
}) {
  const alignClass =
    align === "right"
      ? "text-right"
      : align === "center"
        ? "text-center"
        : "text-left";
  return <th className={`px-4 py-3 font-medium ${alignClass}`}>{children}</th>;
}

export function TBody({ children }: { children: ReactNode }) {
  return <tbody className="divide-y divide-border">{children}</tbody>;
}

export function Tr({
  children,
  clickable = false,
}: {
  children: ReactNode;
  clickable?: boolean;
}) {
  return (
    <tr
      className={`transition-colors ${
        clickable ? "cursor-pointer hover:bg-surface-3/60" : "hover:bg-surface-3/30"
      }`}
    >
      {children}
    </tr>
  );
}

export function Td({
  children,
  align = "left",
  muted = false,
  colSpan,
}: {
  children: ReactNode;
  align?: "left" | "right" | "center";
  muted?: boolean;
  colSpan?: number;
}) {
  const alignClass =
    align === "right"
      ? "text-right"
      : align === "center"
        ? "text-center"
        : "text-left";
  return (
    <td
      colSpan={colSpan}
      className={`px-4 py-3.5 ${alignClass} ${
        muted ? "text-text-secondary" : "text-text-primary"
      }`}
    >
      {children}
    </td>
  );
}

export function EmptyRow({ colSpan, children }: { colSpan: number; children: ReactNode }) {
  return (
    <tr>
      <Td colSpan={colSpan} align="center">
        <div className="py-6 text-text-tertiary">{children}</div>
      </Td>
    </tr>
  );
}

export function TableFooter({
  total,
  page = 1,
  pages = 1,
}: {
  total: number;
  page?: number;
  pages?: number;
}) {
  return (
    <div className="flex items-center justify-between border-t border-border px-4 py-3 text-xs text-text-tertiary">
      <span>Mostrando {total} registros</span>
      <div className="flex items-center gap-1">
        {Array.from({ length: pages }).map((_, i) => (
          <button
            key={i}
            type="button"
            className={`h-7 w-7 rounded-lg text-xs font-medium transition-colors ${
              i + 1 === page
                ? "bg-brand text-[#04241c]"
                : "text-text-secondary hover:bg-surface-3"
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

"use client";

import { usePathname } from "next/navigation";
import { titleForPath } from "@/lib/nav";
import { ROLES } from "@/lib/types";
import type { Role } from "@/lib/types";
import { IconBell } from "@/components/icons";

const ROLE_NAMES: Record<Role, string> = {
  coordinador: "Angelica Hernandez",
  institucional: "Cuenta institucional",
  autoridad: "Secretaría de Gobierno",
};

export function Topbar({ role, alertCount = 0 }: { role: Role; alertCount?: number }) {
  const pathname = usePathname();
  const { title, parent } = titleForPath(pathname);
  const roleInfo = ROLES.find((r) => r.id === role)!;
  const name = ROLE_NAMES[role];
  const initials = name
    .split(" ")
    .filter((w) => w[0] === w[0]?.toUpperCase())
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <header className="flex h-16 shrink-0 items-center justify-between border-b border-border bg-surface/70 px-6 backdrop-blur">
      <div>
        {parent ? (
          <p className="text-[11px] font-medium text-text-tertiary">{parent}</p>
        ) : null}
        <h2 className="text-base font-semibold text-text-primary">{title}</h2>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          className="relative flex h-9 w-9 items-center justify-center rounded-lg text-text-secondary transition-colors hover:bg-surface-3 hover:text-text-primary"
        >
          <IconBell className="h-4.5 w-4.5" />
          {alertCount > 0 ? (
            <span className="absolute right-1.5 top-1.5 flex h-2 w-2 rounded-full bg-danger ring-2 ring-surface" />
          ) : null}
        </button>

        <div className="flex items-center gap-2.5 border-l border-border pl-4">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-accent-blue-soft text-sm font-semibold text-accent-blue">
            {initials || "U"}
          </span>
          <div className="hidden sm:block">
            <p className="text-sm font-medium leading-tight text-text-primary">
              {name}
            </p>
            <p className="text-[11px] leading-tight text-text-tertiary">
              {roleInfo.label}
            </p>
          </div>
        </div>
      </div>
    </header>
  );
}

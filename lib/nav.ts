import type { Role } from "./types";
import {
  IconBarChart,
  IconBuilding,
  IconClipboard,
  IconDatabase,
  IconGraduationCap,
  IconHandshake,
  IconHome,
  IconSettings,
} from "@/components/icons";
import type { IconProps } from "@/components/icons";
import type { ComponentType } from "react";

export interface NavChild {
  label: string;
  href: string;
  roles: Role[];
}

export interface NavItem {
  label: string;
  href?: string;
  icon: ComponentType<IconProps>;
  roles: Role[];
  children?: NavChild[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: "Inicio",
    href: "/dashboard",
    icon: IconHome,
    roles: ["coordinador", "institucional", "autoridad"],
  },
  {
    label: "Encuestas",
    href: "/dashboard/encuestas",
    icon: IconClipboard,
    roles: ["coordinador"],
  },
  {
    label: "Talleres",
    href: "/dashboard/talleres",
    icon: IconGraduationCap,
    roles: ["coordinador"],
  },
  {
    label: "Mediación Comunitaria",
    href: "/dashboard/mediacion",
    icon: IconHandshake,
    roles: ["coordinador", "institucional"],
  },
  {
    label: "Articulación Institucional",
    icon: IconBuilding,
    roles: ["coordinador", "institucional"],
    children: [
      { label: "Matriz de Compromisos", href: "/dashboard/articulacion/compromisos", roles: ["coordinador", "institucional"] },
      { label: "Casos Remitidos", href: "/dashboard/articulacion/casos", roles: ["coordinador", "institucional"] },
      { label: "Actas del Comité", href: "/dashboard/articulacion/actas", roles: ["coordinador", "institucional"] },
    ],
  },
  {
    label: "Impacto y Contexto",
    icon: IconDatabase,
    roles: ["coordinador", "institucional", "autoridad"],
    children: [
      { label: "Resultados de Encuesta", href: "/dashboard/impacto/encuesta", roles: ["coordinador", "institucional", "autoridad"] },
      { label: "Datos SIEDCO", href: "/dashboard/impacto/siedco", roles: ["coordinador", "institucional"] },
    ],
  },
  {
    label: "Dashboard de Indicadores",
    href: "/dashboard/indicadores",
    icon: IconBarChart,
    roles: ["coordinador", "institucional", "autoridad"],
  },
  {
    label: "Administración",
    href: "/dashboard/administracion",
    icon: IconSettings,
    roles: ["coordinador"],
  },
];

export function navForRole(role: Role): NavItem[] {
  return NAV_ITEMS.filter((item) => item.roles.includes(role))
    .map((item) => ({
      ...item,
      children: item.children?.filter((child) => child.roles.includes(role)),
    }));
}

export function titleForPath(pathname: string): { title: string; parent?: string } {
  for (const item of NAV_ITEMS) {
    if (item.href === pathname) return { title: item.label };
    const child = item.children?.find((c) => pathname.startsWith(c.href));
    if (child) return { title: child.label, parent: item.label };
  }
  return { title: "Panel Administrativo" };
}

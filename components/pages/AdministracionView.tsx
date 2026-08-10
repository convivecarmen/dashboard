"use client";

import { useMemo, useState } from "react";
import type { Usuario } from "@/lib/types";
import { BARRIOS_Y_VEREDAS, INSTITUCIONES } from "@/lib/mock-data";
import { Tabs } from "@/components/ui/Tabs";
import { Button } from "@/components/ui/Button";
import { FilterBar, Input, Select, SearchInput } from "@/components/ui/Form";
import { EmptyRow, Table, TBody, Td, THead, Th, Tr } from "@/components/ui/Table";
import { StatusBadge, Pill } from "@/components/ui/Badge";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { IconPlus, IconX } from "@/components/icons";

const ROLE_VARIANT: Record<string, "success" | "warning" | "info" | "neutral"> = {
  "Coordinación del Programa": "success",
  "Enlace Institucional": "warning",
  "Autoridad Municipal": "info",
  Encuestador: "neutral",
};

function UsuariosTab({ data }: { data: Usuario[] }) {
  const [rol, setRol] = useState("Todos");
  const [search, setSearch] = useState("");
  const roles = useMemo(() => Array.from(new Set(data.map((u) => u.rol))), [data]);

  const filtered = data.filter((u) => {
    if (rol !== "Todos" && u.rol !== rol) return false;
    if (search && !`${u.nombre} ${u.correo}`.toLowerCase().includes(search.toLowerCase()))
      return false;
    return true;
  });

  return (
    <div>
      <FilterBar>
        <Select value={rol} onChange={(e) => setRol(e.target.value)}>
          <option>Todos</option>
          {roles.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </Select>
        <div className="w-64">
          <SearchInput
            placeholder="Nombre o correo"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="ml-auto">
          <Button icon={IconPlus}>Nuevo usuario</Button>
        </div>
      </FilterBar>

      <Table>
        <THead>
          <Th>Nombre</Th>
          <Th>Correo</Th>
          <Th>Rol</Th>
          <Th>Estado</Th>
          <Th align="right">Última conexión</Th>
        </THead>
        <TBody>
          {filtered.map((u, i) => (
            <Tr key={i}>
              <Td>{u.nombre}</Td>
              <Td muted>{u.correo}</Td>
              <Td>
                <Pill variant={ROLE_VARIANT[u.rol] ?? "neutral"}>{u.rol}</Pill>
              </Td>
              <Td>
                <StatusBadge status={u.estado} />
              </Td>
              <Td align="right" muted>
                {u.ultimaConexion}
              </Td>
            </Tr>
          ))}
          {filtered.length === 0 ? (
            <EmptyRow colSpan={5}>
              {data.length === 0
                ? "Aún no hay usuarios registrados."
                : "No se encontraron usuarios con estos filtros."}
            </EmptyRow>
          ) : null}
        </TBody>
      </Table>
    </div>
  );
}

function EditableList({
  title,
  subtitle,
  items,
}: {
  title: string;
  subtitle: string;
  items: string[];
}) {
  const [list, setList] = useState(items);
  const [draft, setDraft] = useState("");

  function add() {
    if (!draft.trim()) return;
    setList((prev) => [...prev, draft.trim()]);
    setDraft("");
  }

  function remove(item: string) {
    setList((prev) => prev.filter((i) => i !== item));
  }

  return (
    <Card>
      <CardHeader title={title} subtitle={subtitle} />
      <CardBody>
        <div className="mb-4 flex gap-2">
          <Input
            placeholder="Agregar nuevo..."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && add()}
          />
          <Button icon={IconPlus} onClick={add}>
            Agregar
          </Button>
        </div>
        <ul className="flex max-h-80 flex-col gap-1 overflow-y-auto">
          {list.map((item) => (
            <li
              key={item}
              className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-text-primary hover:bg-surface-3"
            >
              {item}
              <button
                type="button"
                onClick={() => remove(item)}
                className="text-text-tertiary hover:text-danger"
              >
                <IconX className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      </CardBody>
    </Card>
  );
}

function CatalogosTab() {
  return (
    <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
      <EditableList
        title="Zonas / Barrios / Veredas"
        subtitle="Territorio usado en encuestas, talleres y reportes"
        items={BARRIOS_Y_VEREDAS}
      />
      <EditableList
        title="Instituciones"
        subtitle="Entidades disponibles en Articulación Institucional"
        items={INSTITUCIONES}
      />
    </div>
  );
}

export function AdministracionView({ usuarios }: { usuarios: Usuario[] }) {
  return (
    <Tabs
      tabs={[
        { id: "usuarios", label: "Usuarios", content: <UsuariosTab data={usuarios} /> },
        { id: "catalogos", label: "Catálogos", content: <CatalogosTab /> },
      ]}
    />
  );
}

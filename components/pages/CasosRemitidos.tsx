"use client";

import { useMemo, useState } from "react";
import type { CasoRemitido } from "@/lib/types";
import { KpiCard } from "@/components/ui/KpiCard";
import { FilterBar, Select } from "@/components/ui/Form";
import { EmptyRow, Table, TBody, Td, THead, Th, Tr } from "@/components/ui/Table";
import { StatusBadge, Pill } from "@/components/ui/Badge";
import { IconAlertTriangle, IconHandshake } from "@/components/icons";

export function CasosRemitidos({ data }: { data: CasoRemitido[] }) {
  const [estado, setEstado] = useState("Todos");

  const filtered = useMemo(
    () => data.filter((c) => estado === "Todos" || c.estado === estado),
    [data, estado],
  );

  const tiempos = data
    .map((c) => c.tiempoRespuestaDias)
    .filter((v): v is number => v !== null);
  const tiempoMedio = (
    tiempos.reduce((a, b) => a + b, 0) / (tiempos.length || 1)
  ).toFixed(1);
  const pendientes = data.filter((c) => c.estado === "Pendiente").length;

  return (
    <div>
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <KpiCard
          label="Tiempo medio de respuesta"
          value={tiempoMedio}
          suffix="días"
          helpText="Desde remisión hasta atención"
        />
        <KpiCard
          label="Casos pendientes"
          value={pendientes}
          trend={pendientes > 0 ? -pendientes : 0}
          trendLabel="requieren seguimiento"
        />
        <KpiCard label="Total de casos" value={data.length} />
      </div>

      <FilterBar>
        <Select value={estado} onChange={(e) => setEstado(e.target.value)}>
          <option>Todos</option>
          <option>Atendido</option>
          <option>Pendiente</option>
        </Select>
      </FilterBar>

      <Table>
        <THead>
          <Th>Caso de origen</Th>
          <Th>Entidad destino</Th>
          <Th>Fecha remisión</Th>
          <Th>Fecha atención</Th>
          <Th>Tiempo de respuesta</Th>
          <Th align="right">Estado</Th>
        </THead>
        <TBody>
          {filtered.map((c, i) => (
            <Tr key={i}>
              <Td>
                <Pill variant={c.origen === "Alerta temprana" ? "danger" : "info"}>
                  {c.origen === "Alerta temprana" ? (
                    <IconAlertTriangle className="mr-1 h-3 w-3" />
                  ) : (
                    <IconHandshake className="mr-1 h-3 w-3" />
                  )}
                  {c.origen}
                </Pill>
              </Td>
              <Td>{c.entidadDestino}</Td>
              <Td muted>{c.fechaRemision}</Td>
              <Td muted>{c.fechaAtencion ?? "—"}</Td>
              <Td muted>
                {c.tiempoRespuestaDias !== null
                  ? `${c.tiempoRespuestaDias} días`
                  : "—"}
              </Td>
              <Td align="right">
                <StatusBadge status={c.estado} />
              </Td>
            </Tr>
          ))}
          {filtered.length === 0 ? (
            <EmptyRow colSpan={6}>
              {data.length === 0
                ? "Aún no hay casos remitidos a otras entidades."
                : "No se encontraron casos con este estado."}
            </EmptyRow>
          ) : null}
        </TBody>
      </Table>
    </div>
  );
}

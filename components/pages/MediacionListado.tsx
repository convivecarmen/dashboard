"use client";

import { useMemo, useState } from "react";
import type { CasoMediacion } from "@/lib/types";
import { BARRIOS_Y_VEREDAS } from "@/lib/mock-data";
import { KpiCard } from "@/components/ui/KpiCard";
import { FilterBar, SearchInput, Select } from "@/components/ui/Form";
import { EmptyRow, Table, TBody, Td, TableFooter, THead, Th, Tr } from "@/components/ui/Table";
import { StatusBadge } from "@/components/ui/Badge";
import { IconHandshake } from "@/components/icons";

export function MediacionListado({ data }: { data: CasoMediacion[] }) {
  const [barrio, setBarrio] = useState("Todos");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return data.filter((c) => {
      if (barrio !== "Todos" && c.barrio !== barrio) return false;
      if (search && !c.tipoConflicto.toLowerCase().includes(search.toLowerCase()))
        return false;
      return true;
    });
  }, [data, barrio, search]);

  const resueltos = data.filter((c) => c.resultado === "Resuelto sin escalar").length;
  const tasaResolucion =
    data.length > 0 ? Math.round((resueltos / data.length) * 100) : 0;

  return (
    <div>
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <KpiCard
          label="Tasa de resolución comunitaria"
          value={tasaResolucion}
          suffix="%"
          icon={IconHandshake}
          helpText="Conflictos resueltos sin intervención policial"
        />
        <KpiCard
          label="Casos registrados"
          value={data.length}
          helpText={`${resueltos} resueltos sin escalar`}
        />
      </div>

      <FilterBar>
        <Select value={barrio} onChange={(e) => setBarrio(e.target.value)}>
          <option>Todos</option>
          {BARRIOS_Y_VEREDAS.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </Select>
        <div className="w-56">
          <SearchInput
            placeholder="Tipo de conflicto"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </FilterBar>

      <Table footer={<TableFooter total={filtered.length} />}>
        <THead>
          <Th>Fecha</Th>
          <Th>Barrio</Th>
          <Th>Tipo de conflicto</Th>
          <Th>Mecanismo utilizado</Th>
          <Th align="right">Resultado</Th>
        </THead>
        <TBody>
          {filtered.map((c, i) => (
            <Tr key={i} clickable>
              <Td muted>{c.fecha}</Td>
              <Td>{c.barrio}</Td>
              <Td muted>{c.tipoConflicto}</Td>
              <Td muted>{c.mecanismo}</Td>
              <Td align="right">
                <StatusBadge status={c.resultado} />
              </Td>
            </Tr>
          ))}
          {filtered.length === 0 ? (
            <EmptyRow colSpan={5}>
              {data.length === 0
                ? "Aún no se han registrado casos de mediación."
                : "No se encontraron casos con estos filtros."}
            </EmptyRow>
          ) : null}
        </TBody>
      </Table>
    </div>
  );
}

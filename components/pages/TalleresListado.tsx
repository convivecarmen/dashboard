"use client";

import { useMemo, useState } from "react";
import type { Taller } from "@/lib/types";
import { BARRIOS_Y_VEREDAS, BARRIOS, VEREDAS } from "@/lib/mock-data";
import { FilterBar, SearchInput, Select } from "@/components/ui/Form";
import { EmptyRow, Table, TBody, Td, TableFooter, THead, Th, Tr } from "@/components/ui/Table";
import { StatusBadge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";

export function TalleresListado({ data }: { data: Taller[] }) {
  const [barrio, setBarrio] = useState("Todos");
  const [search, setSearch] = useState("");

  const filtered = useMemo(() => {
    return data.filter((t) => {
      if (barrio !== "Todos" && t.barrio !== barrio) return false;
      if (search && !`${t.facilitador} ${t.tema}`.toLowerCase().includes(search.toLowerCase()))
        return false;
      return true;
    });
  }, [data, barrio, search]);

  const barriosImpactados = new Set(data.map((t) => t.barrio)).size;
  const totalTerritorio = BARRIOS.length + VEREDAS.length;
  const coberturaPct = Math.round((barriosImpactados / totalTerritorio) * 100);

  return (
    <div>
      <div className="mb-6 rounded-2xl border border-border bg-surface-2 p-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-text-secondary">
              Cobertura territorial
            </p>
            <p className="mt-1 text-xs text-text-tertiary">
              {barriosImpactados} de {totalTerritorio} barrios/veredas impactados
              por talleres de sensibilización
            </p>
          </div>
          <p className="text-3xl font-semibold text-text-primary">
            {coberturaPct}%
          </p>
        </div>
        <div className="mt-4">
          <ProgressBar value={coberturaPct} />
        </div>
      </div>

      <FilterBar>
        <Select value={barrio} onChange={(e) => setBarrio(e.target.value)}>
          <option>Todos</option>
          {BARRIOS_Y_VEREDAS.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </Select>
        <div className="w-64">
          <SearchInput
            placeholder="Facilitador o tema del taller"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </FilterBar>

      <Table footer={<TableFooter total={filtered.length} />}>
        <THead>
          <Th>Fecha</Th>
          <Th>Barrio / Vereda</Th>
          <Th>Facilitador</Th>
          <Th>Tema</Th>
          <Th align="right">Asistentes</Th>
          <Th align="right">Estado</Th>
        </THead>
        <TBody>
          {filtered.map((t, i) => (
            <Tr key={i} clickable>
              <Td muted>{t.fecha}</Td>
              <Td>{t.barrio}</Td>
              <Td muted>{t.facilitador}</Td>
              <Td muted>{t.tema}</Td>
              <Td align="right">{t.asistentes}</Td>
              <Td align="right">
                <StatusBadge status={t.estado} />
              </Td>
            </Tr>
          ))}
          {filtered.length === 0 ? (
            <EmptyRow colSpan={6}>
              {data.length === 0
                ? "Aún no se ha registrado ningún taller."
                : "No se encontraron talleres con estos filtros."}
            </EmptyRow>
          ) : null}
        </TBody>
      </Table>
    </div>
  );
}

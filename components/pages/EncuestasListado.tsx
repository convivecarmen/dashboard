"use client";

import { useMemo, useRef, useState } from "react";
import type { Encuesta } from "@/lib/types";
import { BARRIOS_Y_VEREDAS, ZONAS } from "@/lib/mock-data";
import { findColumn, parseCsv } from "@/lib/csv";
import { KpiCard } from "@/components/ui/KpiCard";
import { Button } from "@/components/ui/Button";
import { FilterBar, SearchInput, Select } from "@/components/ui/Form";
import { EmptyRow, Table, TBody, Td, TableFooter, THead, Th, Tr } from "@/components/ui/Table";
import { StatusBadge } from "@/components/ui/Badge";
import { IconCheck, IconClipboard, IconUpload, IconX } from "@/components/icons";

function parseEncuestas(text: string): Encuesta[] {
  const rows = parseCsv(text);
  if (rows.length === 0) return [];

  const header = rows[0];
  const idCol = findColumn(header, "n° de encuesta", "id", "encuesta");
  const fechaCol = findColumn(header, "fecha");
  const encuestadorCol = findColumn(header, "encuestador");
  const zonaCol = findColumn(header, "zona");
  const barrioCol = findColumn(header, "barrio");
  const estadoCol = findColumn(header, "estado");

  const looksLikeHeader = idCol !== -1 || fechaCol !== -1 || encuestadorCol !== -1;
  const dataRows = looksLikeHeader ? rows.slice(1) : rows;

  return dataRows
    .filter((r) => r.some((cell) => cell.length > 0))
    .map((r, i) => {
      const estadoRaw = (estadoCol !== -1 ? r[estadoCol] : "") ?? "";
      const estado: Encuesta["estado"] = /incomplet/i.test(estadoRaw)
        ? "Incompleta"
        : "Completa";
      return {
        id: (idCol !== -1 ? r[idCol] : "") || `IMP-${Date.now()}-${i}`,
        fecha: (fechaCol !== -1 ? r[fechaCol] : "") || "Sin fecha",
        encuestador: (encuestadorCol !== -1 ? r[encuestadorCol] : "") || "Sin asignar",
        zona: (zonaCol !== -1 ? r[zonaCol] : "") || ZONAS[0],
        barrio: (barrioCol !== -1 ? r[barrioCol] : "") || "Sin barrio",
        estado,
      };
    });
}

export function EncuestasListado({ data }: { data: Encuesta[] }) {
  const [rows, setRows] = useState(data);
  const [zona, setZona] = useState("Todas");
  const [barrio, setBarrio] = useState("Todos");
  const [search, setSearch] = useState("");
  const [importMsg, setImportMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filtered = useMemo(() => {
    return rows.filter((e) => {
      if (zona !== "Todas" && e.zona !== zona) return false;
      if (barrio !== "Todos" && e.barrio !== barrio) return false;
      if (search && !`${e.id} ${e.encuestador}`.toLowerCase().includes(search.toLowerCase()))
        return false;
      return true;
    });
  }, [rows, zona, barrio, search]);

  const completadas = rows.filter((e) => e.estado === "Completa").length;
  const pctCompletadas =
    rows.length > 0 ? Math.round((completadas / rows.length) * 100) : 0;

  function handleImportClick() {
    fileInputRef.current?.click();
  }

  function handleFileSelected(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      try {
        const text = String(reader.result ?? "");
        const imported = parseEncuestas(text);
        if (imported.length === 0) {
          setImportMsg({ ok: false, text: "El archivo no contiene filas válidas para importar." });
          return;
        }
        setRows((prev) => [...imported, ...prev]);
        setImportMsg({
          ok: true,
          text: `Se importaron ${imported.length} encuesta(s) desde ${file.name}.`,
        });
      } catch {
        setImportMsg({ ok: false, text: "No se pudo leer el archivo. Verifica que sea un CSV válido." });
      }
    };
    reader.onerror = () => {
      setImportMsg({ ok: false, text: "No se pudo leer el archivo." });
    };
    reader.readAsText(file);
  }

  return (
    <div>
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Total de encuestas"
          value={rows.length}
          icon={IconClipboard}
          helpText="Línea base PISCC"
        />
        <KpiCard
          label="% completadas"
          value={pctCompletadas}
          suffix="%"
          helpText={`${completadas} de ${rows.length} encuestas`}
        />
      </div>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-text-tertiary">
          Importa un archivo CSV exportado desde la app móvil o KoboToolbox.
        </p>
        <input
          ref={fileInputRef}
          type="file"
          accept=".csv,text/csv"
          className="hidden"
          onChange={handleFileSelected}
        />
        <Button icon={IconUpload} onClick={handleImportClick}>
          Importar encuestas
        </Button>
      </div>

      {importMsg ? (
        <div
          className={`mb-4 flex items-center justify-between gap-3 rounded-lg px-3 py-2 text-xs ${
            importMsg.ok ? "bg-brand-soft text-brand" : "bg-danger-soft text-danger"
          }`}
        >
          <span className="flex items-center gap-2">
            {importMsg.ok ? (
              <IconCheck className="h-3.5 w-3.5" />
            ) : (
              <IconX className="h-3.5 w-3.5" />
            )}
            {importMsg.text}
          </span>
          <button
            type="button"
            onClick={() => setImportMsg(null)}
            className="text-current opacity-70 hover:opacity-100"
          >
            <IconX className="h-3.5 w-3.5" />
          </button>
        </div>
      ) : null}

      <FilterBar>
        <Select value={zona} onChange={(e) => setZona(e.target.value)}>
          <option>Todas</option>
          {ZONAS.map((z) => (
            <option key={z}>{z}</option>
          ))}
        </Select>
        <Select value={barrio} onChange={(e) => setBarrio(e.target.value)}>
          <option>Todos</option>
          {BARRIOS_Y_VEREDAS.map((b) => (
            <option key={b}>{b}</option>
          ))}
        </Select>
        <div className="w-56">
          <SearchInput
            placeholder="N° de encuesta o encuestador"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </FilterBar>

      <Table footer={<TableFooter total={filtered.length} />}>
        <THead>
          <Th>N° de encuesta</Th>
          <Th>Fecha</Th>
          <Th>Encuestador</Th>
          <Th>Zona</Th>
          <Th>Barrio</Th>
          <Th align="right">Estado</Th>
        </THead>
        <TBody>
          {filtered.map((e) => (
            <Tr key={e.id} clickable>
              <Td>
                <span className="font-mono text-xs text-text-secondary">{e.id}</span>
              </Td>
              <Td muted>{e.fecha}</Td>
              <Td>{e.encuestador}</Td>
              <Td muted>{e.zona}</Td>
              <Td muted>{e.barrio}</Td>
              <Td align="right">
                <StatusBadge status={e.estado} />
              </Td>
            </Tr>
          ))}
          {filtered.length === 0 ? (
            <EmptyRow colSpan={6}>
              {rows.length === 0
                ? "Aún no se ha registrado ninguna encuesta. Importa un archivo o espera a que lleguen desde la app móvil."
                : "No se encontraron encuestas con estos filtros."}
            </EmptyRow>
          ) : null}
        </TBody>
      </Table>
    </div>
  );
}

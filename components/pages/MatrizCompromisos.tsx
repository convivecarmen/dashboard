"use client";

import { useMemo, useState } from "react";
import type { Compromiso } from "@/lib/types";
import { INSTITUCIONES } from "@/lib/mock-data";
import { KpiCard } from "@/components/ui/KpiCard";
import { Button } from "@/components/ui/Button";
import { Input, Select } from "@/components/ui/Form";
import { EmptyRow, Table, TBody, Td, THead, Th, Tr } from "@/components/ui/Table";
import { StatusBadge } from "@/components/ui/Badge";
import { ProgressBar } from "@/components/ui/ProgressBar";
import { IconPencil, IconPlus, IconX } from "@/components/icons";

const ESTADOS: Compromiso["estado"][] = ["Cumplido", "En proceso", "Vencido"];

const emptyDraft: Compromiso = {
  institucion: INSTITUCIONES[0],
  compromiso: "",
  responsable: "",
  fechaLimite: "",
  estado: "En proceso",
};

export function MatrizCompromisos({ data }: { data: Compromiso[] }) {
  const [rows, setRows] = useState(data);
  const [editingIndex, setEditingIndex] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [draft, setDraft] = useState<Compromiso>(emptyDraft);

  const stats = useMemo(() => {
    const cumplidos = rows.filter((r) => r.estado === "Cumplido").length;
    const vencidos = rows.filter((r) => r.estado === "Vencido").length;
    const enProceso = rows.filter((r) => r.estado === "En proceso").length;
    return {
      pct: rows.length > 0 ? Math.round((cumplidos / rows.length) * 100) : 0,
      cumplidos,
      vencidos,
      enProceso,
    };
  }, [rows]);

  function updateEstado(index: number, estado: Compromiso["estado"]) {
    setRows((prev) => prev.map((r, i) => (i === index ? { ...r, estado } : r)));
    setEditingIndex(null);
  }

  function addCompromiso() {
    if (!draft.compromiso || !draft.responsable || !draft.fechaLimite) return;
    setRows((prev) => [draft, ...prev]);
    setDraft(emptyDraft);
    setShowForm(false);
  }

  return (
    <div>
      <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-surface-2 p-5">
          <p className="text-sm font-medium text-text-secondary">
            % de cumplimiento
          </p>
          <p className="mt-2 text-3xl font-semibold text-text-primary">
            {stats.pct}%
          </p>
          <div className="mt-3">
            <ProgressBar value={stats.pct} />
          </div>
        </div>
        <KpiCard label="Compromisos en proceso" value={stats.enProceso} />
        <KpiCard
          label="Compromisos vencidos"
          value={stats.vencidos}
          trend={stats.vencidos > 0 ? -stats.vencidos : 0}
          trendLabel="requieren seguimiento"
        />
      </div>

      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-text-tertiary">
          Haz clic en el estado de cualquier fila para actualizarlo.
        </p>
        <Button icon={IconPlus} onClick={() => setShowForm((s) => !s)}>
          Nuevo compromiso
        </Button>
      </div>

      {showForm ? (
        <div className="mb-4 grid grid-cols-1 gap-3 rounded-xl border border-border bg-surface-2 p-4 sm:grid-cols-5">
          <Select
            value={draft.institucion}
            onChange={(e) => setDraft((d) => ({ ...d, institucion: e.target.value }))}
          >
            {INSTITUCIONES.map((i) => (
              <option key={i}>{i}</option>
            ))}
          </Select>
          <Input
            placeholder="Descripción del compromiso"
            className="sm:col-span-2"
            value={draft.compromiso}
            onChange={(e) => setDraft((d) => ({ ...d, compromiso: e.target.value }))}
          />
          <Input
            placeholder="Responsable"
            value={draft.responsable}
            onChange={(e) => setDraft((d) => ({ ...d, responsable: e.target.value }))}
          />
          <Input
            placeholder="Fecha límite (ej. 30 nov 2025)"
            value={draft.fechaLimite}
            onChange={(e) => setDraft((d) => ({ ...d, fechaLimite: e.target.value }))}
          />
          <div className="flex gap-2 sm:col-span-5">
            <Button onClick={addCompromiso}>Guardar compromiso</Button>
            <Button variant="secondary" onClick={() => setShowForm(false)}>
              Cancelar
            </Button>
          </div>
        </div>
      ) : null}

      <Table>
        <THead>
          <Th>Institución</Th>
          <Th>Compromiso</Th>
          <Th>Responsable</Th>
          <Th>Fecha límite</Th>
          <Th align="right">Estado</Th>
        </THead>
        <TBody>
          {rows.map((r, i) => (
            <Tr key={i}>
              <Td>{r.institucion}</Td>
              <Td muted>{r.compromiso}</Td>
              <Td muted>{r.responsable}</Td>
              <Td muted>{r.fechaLimite}</Td>
              <Td align="right">
                {editingIndex === i ? (
                  <div className="flex items-center justify-end gap-1.5">
                    <Select
                      autoFocus
                      value={r.estado}
                      onChange={(e) =>
                        updateEstado(i, e.target.value as Compromiso["estado"])
                      }
                      className="h-8 text-xs"
                    >
                      {ESTADOS.map((e) => (
                        <option key={e}>{e}</option>
                      ))}
                    </Select>
                    <button
                      type="button"
                      onClick={() => setEditingIndex(null)}
                      className="text-text-tertiary hover:text-text-primary"
                    >
                      <IconX className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setEditingIndex(i)}
                    className="group inline-flex items-center gap-2"
                  >
                    <StatusBadge status={r.estado} />
                    <IconPencil className="h-3.5 w-3.5 text-text-tertiary opacity-0 transition-opacity group-hover:opacity-100" />
                  </button>
                )}
              </Td>
            </Tr>
          ))}
          {rows.length === 0 ? (
            <EmptyRow colSpan={5}>
              Aún no hay compromisos registrados en la matriz.
            </EmptyRow>
          ) : null}
        </TBody>
      </Table>
    </div>
  );
}

"use client";

import { useState } from "react";
import type { Acta } from "@/lib/types";
import { Button } from "@/components/ui/Button";
import { Card, CardBody } from "@/components/ui/Card";
import { Input } from "@/components/ui/Form";
import { IconFileText, IconPlus, IconUpload, IconUsers } from "@/components/icons";
import { EmptyState } from "@/components/ui/EmptyState";

export function ActasComite({ data }: { data: Acta[] }) {
  const [actas, setActas] = useState(data);
  const [showForm, setShowForm] = useState(false);
  const [fecha, setFecha] = useState("");
  const [asistentes, setAsistentes] = useState("");
  const [resumen, setResumen] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);

  function submit() {
    if (!fecha || !resumen) return;
    setActas((prev) => [
      {
        fecha,
        asistentes: Number(asistentes) || 0,
        resumen,
        adjunto: fileName ?? "sin_adjunto.pdf",
      },
      ...prev,
    ]);
    setFecha("");
    setAsistentes("");
    setResumen("");
    setFileName(null);
    setShowForm(false);
  }

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <Button icon={IconPlus} onClick={() => setShowForm((s) => !s)}>
          Registrar nueva acta
        </Button>
      </div>

      {showForm ? (
        <Card className="mb-6">
          <CardBody className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div>
              <p className="mb-1.5 text-xs font-medium text-text-secondary">
                Fecha de sesión
              </p>
              <Input
                placeholder="ej. 12 nov 2025"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
              />
            </div>
            <div>
              <p className="mb-1.5 text-xs font-medium text-text-secondary">
                N° de asistentes
              </p>
              <Input
                type="number"
                min={0}
                value={asistentes}
                onChange={(e) => setAsistentes(e.target.value)}
              />
            </div>
            <div className="sm:col-span-2">
              <p className="mb-1.5 text-xs font-medium text-text-secondary">
                Acuerdos de la sesión
              </p>
              <textarea
                value={resumen}
                onChange={(e) => setResumen(e.target.value)}
                rows={3}
                className="w-full rounded-lg border border-border bg-surface-3 px-3 py-2 text-sm text-text-primary outline-none placeholder:text-text-tertiary focus:border-brand/60"
                placeholder="Resumen de los acuerdos y compromisos pactados..."
              />
            </div>
            <div className="sm:col-span-2">
              <p className="mb-1.5 text-xs font-medium text-text-secondary">
                Adjuntar acta firmada
              </p>
              <label className="flex h-24 cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-border-strong bg-surface-3/50 text-xs text-text-tertiary transition-colors hover:border-brand/50">
                <IconUpload className="h-5 w-5" />
                {fileName ?? "Arrastra y suelta o haz clic para subir un PDF"}
                <input
                  type="file"
                  accept="application/pdf"
                  className="hidden"
                  onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
                />
              </label>
            </div>
            <div className="flex gap-2 sm:col-span-2">
              <Button onClick={submit}>Guardar acta</Button>
              <Button variant="secondary" onClick={() => setShowForm(false)}>
                Cancelar
              </Button>
            </div>
          </CardBody>
        </Card>
      ) : null}

      {actas.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface-2">
          <EmptyState
            icon={IconFileText}
            title="Aún no hay actas registradas"
            description="Cuando se realice una sesión del Comité de Convivencia, regístrala aquí."
          />
        </div>
      ) : null}

      <div className="flex flex-col gap-3">
        {actas.map((a, i) => (
          <Card key={i}>
            <CardBody className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
              <div className="min-w-0">
                <div className="flex items-center gap-3 text-sm">
                  <span className="font-semibold text-text-primary">
                    {a.fecha}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-text-tertiary">
                    <IconUsers className="h-3.5 w-3.5" />
                    {a.asistentes} asistentes
                  </span>
                </div>
                <p className="mt-2 text-sm text-text-secondary">{a.resumen}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2 rounded-lg border border-border bg-surface-3 px-3 py-2 text-xs text-text-secondary">
                <IconFileText className="h-4 w-4 text-brand" />
                {a.adjunto}
              </div>
            </CardBody>
          </Card>
        ))}
      </div>
    </div>
  );
}

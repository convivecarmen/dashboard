"use client";

import { useState } from "react";
import type { CargaSiedco } from "@/lib/types";
import { ZONAS } from "@/lib/mock-data";
import { Card, CardHeader, CardBody } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Input, Label, Select } from "@/components/ui/Form";
import { EmptyRow, Table, TBody, Td, THead, Th, Tr } from "@/components/ui/Table";
import { IconUpload } from "@/components/icons";

export function CargaSiedcoView({ data }: { data: CargaSiedco[] }) {
  const [cargas, setCargas] = useState(data);
  const [zona, setZona] = useState<string>(ZONAS[0]);
  const [mes, setMes] = useState("");
  const [rinas, setRinas] = useState("");
  const [ruido, setRuido] = useState("");
  const [fileName, setFileName] = useState<string | null>(null);

  function submit() {
    if (!mes || (!rinas && !ruido)) return;
    setCargas((prev) => [
      {
        fechaCarga: new Date().toLocaleDateString("es-CO", {
          day: "2-digit",
          month: "short",
          year: "numeric",
        }),
        zona,
        mesReferencia: mes,
        comparendosRinas: Number(rinas) || 0,
        comparendosRuido: Number(ruido) || 0,
        usuario: "Coordinación",
      },
      ...prev,
    ]);
    setMes("");
    setRinas("");
    setRuido("");
    setFileName(null);
  }

  return (
    <div>
      <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader
            title="Importar archivo"
            subtitle="Excel o CSV exportado desde SIEDCO"
          />
          <CardBody>
            <label className="flex h-36 cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-border-strong bg-surface-3/40 text-sm text-text-tertiary transition-colors hover:border-brand/50">
              <IconUpload className="h-6 w-6" />
              <span>
                {fileName ?? "Arrastra y suelta tu archivo aquí"}
              </span>
              <span className="text-xs text-text-tertiary">
                o haz clic para seleccionar (.xlsx, .csv)
              </span>
              <input
                type="file"
                accept=".xlsx,.csv"
                className="hidden"
                onChange={(e) => setFileName(e.target.files?.[0]?.name ?? null)}
              />
            </label>
          </CardBody>
        </Card>

        <Card>
          <CardHeader title="Carga manual" subtitle="Si no cuentas con el archivo" />
          <CardBody className="grid grid-cols-2 gap-3">
            <div>
              <Label>Zona</Label>
              <Select value={zona} onChange={(e) => setZona(e.target.value)} className="w-full">
                {ZONAS.map((z) => (
                  <option key={z}>{z}</option>
                ))}
              </Select>
            </div>
            <div>
              <Label>Mes de referencia</Label>
              <Input
                placeholder="ej. Noviembre 2025"
                value={mes}
                onChange={(e) => setMes(e.target.value)}
              />
            </div>
            <div>
              <Label>Comparendos por riñas</Label>
              <Input
                type="number"
                min={0}
                value={rinas}
                onChange={(e) => setRinas(e.target.value)}
              />
            </div>
            <div>
              <Label>Comparendos por ruido</Label>
              <Input
                type="number"
                min={0}
                value={ruido}
                onChange={(e) => setRuido(e.target.value)}
              />
            </div>
            <div className="col-span-2 mt-1">
              <Button className="w-full justify-center" onClick={submit}>
                Cargar datos
              </Button>
            </div>
          </CardBody>
        </Card>
      </div>

      <p className="mb-3 text-sm font-semibold text-text-primary">
        Histórico de cargas
      </p>
      <Table>
        <THead>
          <Th>Fecha de carga</Th>
          <Th>Zona</Th>
          <Th>Mes de referencia</Th>
          <Th align="right">Riñas</Th>
          <Th align="right">Ruido</Th>
          <Th>Usuario</Th>
        </THead>
        <TBody>
          {cargas.map((c, i) => (
            <Tr key={i}>
              <Td muted>{c.fechaCarga}</Td>
              <Td>{c.zona}</Td>
              <Td muted>{c.mesReferencia}</Td>
              <Td align="right">{c.comparendosRinas}</Td>
              <Td align="right">{c.comparendosRuido}</Td>
              <Td muted>{c.usuario}</Td>
            </Tr>
          ))}
          {cargas.length === 0 ? (
            <EmptyRow colSpan={6}>Aún no se ha cargado ningún dato de SIEDCO.</EmptyRow>
          ) : null}
        </TBody>
      </Table>
    </div>
  );
}

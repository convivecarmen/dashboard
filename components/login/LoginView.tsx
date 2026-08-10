"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ROLES } from "@/lib/types";
import type { Role } from "@/lib/types";
import { BYPASS_PASSWORD, setAuthCookie } from "@/lib/auth";
import { IconCheck, IconShieldCheck } from "@/components/icons";

const FEATURES = [
  "Supervisión en tiempo real de encuestas, talleres y mediación comunitaria",
  "Articulación institucional con matriz de compromisos y casos remitidos",
  "Indicadores territoriales de convivencia y seguridad por barrio/vereda",
];

export function LoginView() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const from = searchParams.get("from") ?? "/dashboard";

  const [role, setRole] = useState<Role>("coordinador");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (password !== BYPASS_PASSWORD) {
      setError("Contraseña incorrecta.");
      return;
    }

    setLoading(true);
    setAuthCookie(role);
    router.push(from);
    router.refresh();
  }

  return (
    <div className="flex min-h-screen">
      {/* Panel de marca */}
      <div className="relative hidden w-[42%] shrink-0 overflow-hidden bg-surface lg:flex lg:flex-col lg:justify-between">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(120% 100% at 15% 0%, rgba(38,217,177,0.16) 0%, transparent 55%), radial-gradient(100% 80% at 100% 100%, rgba(91,157,255,0.12) 0%, transparent 55%)",
          }}
        />
        <div className="relative z-10 p-12">
          <div className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft text-brand">
              <IconShieldCheck className="h-6 w-6" />
            </span>
            <div>
              <p className="text-lg font-semibold text-text-primary">
                El Carmen Convive
              </p>
              <p className="text-xs text-text-tertiary">
                Convenio Alcaldía Municipal FUNBICOL· El Carmen de Bolívar
              </p>
            </div>
          </div>

          <h1 className="mt-16 max-w-md text-3xl font-semibold leading-tight tracking-tight text-text-primary">
            Panel administrativo de seguimiento y evaluación
          </h1>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-text-secondary">
            Convivencia como cimiento preventivo de la seguridad: un solo lugar
            para consolidar la gestión del programa y su impacto territorial.
          </p>

          <ul className="mt-10 flex flex-col gap-4">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                  <IconCheck className="h-3 w-3" />
                </span>
                <span className="text-sm text-text-secondary">{f}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative z-10 px-12 pb-10 text-xs text-text-tertiary">
          Datos protegidos bajo la Ley 1581 de Protección de Datos Personales.
        </div>
      </div>

      {/* Panel de formulario */}
      <div className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8 lg:hidden">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-soft text-brand">
              <IconShieldCheck className="h-6 w-6" />
            </span>
          </div>

          <h2 className="text-xl font-semibold text-text-primary">
            Iniciar sesión
          </h2>
          <p className="mt-1 text-sm text-text-tertiary">
            Selecciona tu rol para acceder al panel administrativo.
          </p>

          <form onSubmit={handleSubmit} className="mt-7">
            <div className="flex flex-col gap-2.5">
              {ROLES.map((r) => {
                const active = role === r.id;
                return (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setRole(r.id)}
                    className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                      active
                        ? "border-brand/50 bg-brand-soft"
                        : "border-border bg-surface-2 hover:border-border-strong"
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                        active
                          ? "border-brand bg-brand"
                          : "border-border-strong"
                      }`}
                    >
                      {active ? (
                        <IconCheck className="h-2.5 w-2.5 text-[#04241c]" />
                      ) : null}
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-text-primary">
                        {r.label}
                      </span>
                      <span className="block text-xs text-text-tertiary">
                        {r.description}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5">
              <label className="mb-1.5 block text-xs font-medium text-text-secondary">
                Contraseña
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••"
                autoComplete="current-password"
                className="h-10 w-full rounded-lg border border-border bg-surface-2 px-3 text-sm text-text-primary outline-none transition-colors placeholder:text-text-tertiary focus:border-brand/60"
              />
              <p className="mt-1.5 text-xs text-text-tertiary">
                Acceso temporal de demostración con clave compartida por el
                equipo del programa.
              </p>
            </div>

            {error ? (
              <p className="mt-3 rounded-lg bg-danger-soft px-3 py-2 text-xs text-danger">
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="mt-5 flex h-10 w-full items-center justify-center rounded-lg bg-brand text-sm font-semibold text-[#04241c] transition-colors hover:bg-brand-strong disabled:opacity-60"
            >
              {loading ? "Ingresando..." : "Iniciar sesión"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useEffect, useRef, useState } from "react";
import type { AlertaMapa, IntervencionMapa } from "@/lib/mock-data";
import { EL_CARMEN_DE_BOLIVAR_CENTER } from "@/lib/mock-data";
import { loadGoogleMaps } from "@/lib/google-maps-loader";
import { IconMapPin } from "@/components/icons";

type Status = "loading" | "ready" | "error" | "missing-key";

/* Estilo oscuro personalizado para que el mapa combine con el panel */
const MAP_STYLE = [
  { elementType: "geometry", stylers: [{ color: "#0d1526" }] },
  { elementType: "labels.icon", stylers: [{ visibility: "off" }] },
  { elementType: "labels.text.fill", stylers: [{ color: "#94a3ba" }] },
  { elementType: "labels.text.stroke", stylers: [{ color: "#080d18" }] },
  {
    featureType: "administrative",
    elementType: "geometry",
    stylers: [{ color: "#22304d" }],
  },
  { featureType: "administrative.land_parcel", stylers: [{ visibility: "off" }] },
  { featureType: "poi", stylers: [{ visibility: "off" }] },
  {
    featureType: "poi.park",
    elementType: "geometry",
    stylers: [{ color: "#123326" }],
  },
  { featureType: "road", elementType: "geometry", stylers: [{ color: "#1a2540" }] },
  {
    featureType: "road",
    elementType: "geometry.stroke",
    stylers: [{ color: "#22304d" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry",
    stylers: [{ color: "#1e3a34" }],
  },
  {
    featureType: "road.highway",
    elementType: "geometry.stroke",
    stylers: [{ color: "#26d9b1" }, { weight: 0.6 }],
  },
  { featureType: "transit", stylers: [{ visibility: "off" }] },
  { featureType: "water", elementType: "geometry", stylers: [{ color: "#0a1f3a" }] },
  {
    featureType: "water",
    elementType: "labels.text.fill",
    stylers: [{ color: "#5b9dff" }],
  },
];

export function GoogleMap({
  alertas,
  intervenciones,
}: {
  alertas: AlertaMapa[];
  intervenciones: IntervencionMapa[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const apiKey = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY;
  const [status, setStatus] = useState<Status>(apiKey ? "loading" : "missing-key");

  useEffect(() => {
    if (!apiKey) return;

    let cancelled = false;

    loadGoogleMaps(apiKey)
      .then(() => {
        if (cancelled || !containerRef.current) return;
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const g = (window as any).google;

        const map = new g.maps.Map(containerRef.current, {
          center: EL_CARMEN_DE_BOLIVAR_CENTER,
          zoom: 14,
          styles: MAP_STYLE,
          disableDefaultUI: true,
          zoomControl: true,
          fullscreenControl: true,
          streetViewControl: false,
          mapTypeControl: false,
        });

        new g.maps.Marker({
          position: EL_CARMEN_DE_BOLIVAR_CENTER,
          map,
          title: "El Carmen de Bolívar",
          icon: {
            path: g.maps.SymbolPath.CIRCLE,
            scale: 5,
            fillColor: "#94a3ba",
            fillOpacity: 0.9,
            strokeColor: "#080d18",
            strokeWeight: 1.5,
          },
        });

        for (const alerta of alertas) {
          new g.maps.Marker({
            position: { lat: alerta.lat, lng: alerta.lng },
            map,
            title: `${alerta.barrio} · Alerta ${alerta.nivel}`,
            icon: {
              path: g.maps.SymbolPath.CIRCLE,
              scale: 8,
              fillColor: alerta.nivel === "alto" ? "#f2586b" : "#f5a623",
              fillOpacity: 1,
              strokeColor: "#ffffff",
              strokeWeight: 2,
            },
          });
        }

        for (const intervencion of intervenciones) {
          new g.maps.Marker({
            position: { lat: intervencion.lat, lng: intervencion.lng },
            map,
            title: `${intervencion.barrio} · Huella de intervención`,
            icon: {
              path: g.maps.SymbolPath.CIRCLE,
              scale: 7,
              fillColor: "#26d9b1",
              fillOpacity: 1,
              strokeColor: "#ffffff",
              strokeWeight: 2,
            },
          });
        }

        setStatus("ready");
      })
      .catch(() => {
        if (!cancelled) setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [apiKey, alertas, intervenciones]);

  if (status === "missing-key") {
    return (
      <div className="relative flex aspect-[16/10] w-full flex-col items-center justify-center gap-3 overflow-hidden rounded-2xl border border-dashed border-border-strong bg-surface-3/40 px-6 text-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
          <IconMapPin className="h-5 w-5" />
        </span>
        <p className="text-sm font-medium text-text-primary">
          Mapa de Google no configurado
        </p>
        <p className="max-w-sm text-xs text-text-tertiary">
          Agrega tu clave en{" "}
          <span className="font-mono text-text-secondary">
            NEXT_PUBLIC_GOOGLE_MAPS_API_KEY
          </span>{" "}
          dentro de <span className="font-mono text-text-secondary">.env.local</span>{" "}
          para mostrar el mapa real de El Carmen de Bolívar.
        </p>
      </div>
    );
  }

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-border">
      <div ref={containerRef} className="absolute inset-0" />

      {status === "loading" ? (
        <div className="absolute inset-0 flex items-center justify-center bg-surface-3/60 text-sm text-text-tertiary">
          Cargando mapa de El Carmen de Bolívar…
        </div>
      ) : null}

      {status === "error" ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 bg-surface-3/80 px-6 text-center text-sm text-danger">
          No se pudo cargar Google Maps. Verifica que la clave de API sea
          válida y tenga habilitada la Maps JavaScript API.
        </div>
      ) : null}

      {status === "ready" ? (
        <div className="pointer-events-none absolute bottom-3 left-3 flex flex-col gap-1.5 rounded-lg border border-border bg-black/40 px-3 py-2 text-[11px] text-text-secondary backdrop-blur-sm">
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-danger" /> Zona de alerta
            temprana
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-brand" /> Huella de
            intervención
          </span>
        </div>
      ) : null}
    </div>
  );
}

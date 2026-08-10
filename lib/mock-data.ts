import type {
  Acta,
  CargaSiedco,
  CasoMediacion,
  CasoRemitido,
  Compromiso,
  Encuesta,
  Taller,
  Usuario,
} from "./types";

// --- Catálogos / territorio (configuración base, no "datos" operativos) ---

export const ZONAS = [
  "Casco urbano",
  "Zona rural",
] as const;

export const BARRIOS = [
  "Centro",
  "El Paraíso",
  "Nuevo Milenio",
  "Cielo Azul",
  "La Esperanza",
  "20 de Enero",
  "San José",
  "La Ceiba",
  "Buenos Aires",
  "El Carmelo",
];

export const VEREDAS = [
  "Caracolí",
  "Flor del Monte",
  "Las Palmas",
  "El Tesoro",
  "Mata de Caña",
  "Sabanas del Cerro",
];

export const BARRIOS_Y_VEREDAS = [...BARRIOS, ...VEREDAS];

export const INSTITUCIONES = [
  "Policía Nacional",
  "Alcaldía Municipal",
  "Fiscalía / URI",
  "Comisaría de Familia",
  "Personería Municipal",
  "Ejército Nacional",
  "Junta de Acción Comunal",
];

export const CATALOGO_ZONAS = BARRIOS_Y_VEREDAS;
export const CATALOGO_INSTITUCIONES = INSTITUCIONES;

// --- Datos operativos: sistema recién desplegado, sin registros aún ---

export const ENCUESTAS: Encuesta[] = [];

export const TALLERES: Taller[] = [];

export const CASOS_MEDIACION: CasoMediacion[] = [];

export const COMPROMISOS: Compromiso[] = [];

export const CASOS_REMITIDOS: CasoRemitido[] = [];

export const ACTAS: Acta[] = [];

export const CARGAS_SIEDCO: CargaSiedco[] = [];

export const USUARIOS: Usuario[] = [];

// --- Indicadores agregados (Dashboard de Indicadores) ---

export const TERMOMETRO = {
  tasaResolucionComunitaria: 0,
  tasaResolucionComunitariaTendencia: 0,
  indiceApropiacionEspacio: 0,
  indiceApropiacionEspacioTendencia: 0,
  casosGestionados: 0,
  casosGestionadosTendencia: 0,
};

export const TIPOLOGIA_CONFLICTO: { label: string; value: number }[] = [];

export interface AlertaMapa {
  barrio: string;
  lat: number;
  lng: number;
  nivel: "alto" | "medio";
}

export interface IntervencionMapa {
  barrio: string;
  lat: number;
  lng: number;
}

export const ALERTAS_MAPA: AlertaMapa[] = [];

export const INTERVENCIONES_MAPA: IntervencionMapa[] = [];

export const COBERTURA_PEDAGOGICA: { grupo: string; meta: number; alcanzado: number }[] = [];

export const EFICIENCIA_INSTITUCIONAL = {
  tiempoMedioRespuestaDias: 0,
  tiempoMedioRespuestaTendencia: 0,
  cumplimientoCompromisos: 0,
};

export const COMPARENDOS_MENSUALES: { mes: string; valor: number }[] = [];

export const BRECHA_PERCEPCION = {
  actual: 0,
  meta: 0,
};

export const RESULTADOS_ENCUESTA = {
  rondas: ["Sin rondas registradas"],
  rondaActual: "Sin rondas registradas",
  indicadores: [
    { label: "Se siente seguro en su municipio", actual: 0, anterior: 0 },
    { label: "Se siente seguro en su barrio", actual: 0, anterior: 0 },
    { label: "Confía en la Policía Nacional", actual: 0, anterior: 0 },
    { label: "Confía en la Alcaldía Municipal", actual: 0, anterior: 0 },
  ],
};

export const HOME_KPIS = {
  encuestasRegistradas: 0,
  talleresEsteMes: 0,
  casosMediacionActivos: 0,
  alertasPendientes: 0,
};

// --- Georreferenciación: El Carmen de Bolívar, Bolívar, Colombia ---

export const EL_CARMEN_DE_BOLIVAR_CENTER = { lat: 9.7189, lng: -75.1200 };

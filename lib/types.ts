export type Role = "coordinador" | "institucional" | "autoridad";

export interface RoleInfo {
  id: Role;
  label: string;
  description: string;
}

export const ROLES: RoleInfo[] = [
  {
    id: "coordinador",
    label: "Coordinación del Programa",
    description: "Acceso completo: supervisión, articulación y administración",
  },
  {
    id: "institucional",
    label: "Enlace Institucional",
    description: "Policía, Comisaría de Familia, Personería",
  },
  {
    id: "autoridad",
    label: "Autoridad Municipal",
    description: "Consulta de indicadores y resultados",
  },
];

export type EstadoGenerico = "completo" | "pendiente" | "en_proceso" | "vencido";

export interface Encuesta {
  id: string;
  fecha: string;
  encuestador: string;
  zona: string;
  barrio: string;
  estado: "Completa" | "Incompleta";
}

export interface Taller {
  fecha: string;
  barrio: string;
  facilitador: string;
  tema: string;
  asistentes: number;
  estado: "Completado" | "Programado";
}

export interface CasoMediacion {
  fecha: string;
  barrio: string;
  tipoConflicto: string;
  mecanismo: string;
  resultado: "Resuelto sin escalar" | "Escalado" | "En proceso";
}

export interface Compromiso {
  institucion: string;
  compromiso: string;
  responsable: string;
  fechaLimite: string;
  estado: "Cumplido" | "En proceso" | "Vencido";
}

export interface CasoRemitido {
  origen: "Alerta temprana" | "Mediación comunitaria";
  entidadDestino: string;
  fechaRemision: string;
  fechaAtencion: string | null;
  estado: "Atendido" | "Pendiente";
  tiempoRespuestaDias: number | null;
}

export interface Acta {
  fecha: string;
  asistentes: number;
  resumen: string;
  adjunto: string;
}

export interface CargaSiedco {
  fechaCarga: string;
  zona: string;
  mesReferencia: string;
  comparendosRinas: number;
  comparendosRuido: number;
  usuario: string;
}

export interface Usuario {
  nombre: string;
  correo: string;
  rol: string;
  estado: "Activo" | "Inactivo";
  ultimaConexion: string;
}

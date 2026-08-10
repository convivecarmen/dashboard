# Análisis funcional — El Carmen Convive: Dashboard Administrativo (web / escritorio)

> Análisis derivado de dos documentos fuente:
> 1. `Instrumento_Encuesta_ECSC (1).docx` — instrumento de la Encuesta de Convivencia y Seguridad Ciudadana (línea base PISCC).
> 2. `PARA CHACHI INICIAL SEGUIMIENTO.docx` — diseño metodológico y técnico del sistema de Seguimiento y Evaluación (SyE) "El Carmen Convive".
>
> Este documento cubre el **Dashboard Administrativo**, usado por coordinación del programa, enlaces institucionales y autoridades municipales. La contraparte de captura en campo está en `Analisis-App-Movil.md`.

---

## 1. Alcance y roles

| Rol | Uso principal en el dashboard |
|---|---|
| **Coordinación del programa / Administrador** | Ve el dashboard completo, supervisa y valida los datos capturados en campo, gestiona usuarios |
| **Enlace institucional** (Policía, Comisaría, Personería) | Registra casos remitidos, compromisos y tiempos de respuesta institucional |
| **Autoridades municipales** | Consulta el dashboard de indicadores (mayormente lectura) |

**Dispositivo prioritario:** computador / tablet, layout de escritorio con menú lateral fijo.

**Total: 15 pantallas.**

---

## 2. Acceso (2 pantallas)

| # | Pantalla | Datos que maneja | Qué muestra |
|---|---|---|---|
| P1 | **Login** | Usuario, contraseña, rol | Acceso administrativo |
| P2 | **Home / Panel según rol** | Rol del usuario | Menú lateral de navegación + resumen inicial (KPIs destacados) |

---

## 3. Supervisión de captura de campo

Vistas de consulta/validación de lo que llega desde la App Móvil.

| # | Pantalla | Datos que maneja | Qué muestra |
|---|---|---|---|
| P3 | **Listado de encuestas realizadas** | Todas las encuestas capturadas (filtrable por zona/barrio/fecha/encuestador) | Tabla con estado (completa/incompleta) y acceso al detalle de cada encuesta |
| P4 | **Listado de talleres realizados** | Talleres registrados, filtros por zona/fecha | Tabla + indicador de cobertura territorial (% barrios impactados) |
| P5 | **Listado de casos de mediación** | Casos registrados | Tabla + indicador "% conflictos resueltos sin escalar" |

---

## 4. Módulo 3 — Articulación y Respuesta Institucional

| # | Pantalla | Datos que maneja | Qué muestra |
|---|---|---|---|
| P6 | **Matriz de compromisos interinstitucionales** | Institución, compromiso, responsable, fecha límite, estado | Tabla editable tipo matriz, con % cumplimiento |
| P7 | **Casos remitidos a otras entidades** | Caso origen (de alerta/mediación), entidad destino, fecha de remisión, fecha de atención, estado | Tabla + cálculo de "tiempo medio de respuesta". Recibe en tiempo real las Alertas tempranas creadas desde la App Móvil |
| P8 | **Actas del Comité de Convivencia** | Fecha de sesión, asistentes, acuerdos, adjuntos | Listado de actas + detalle/registro de nueva acta |

---

## 5. Módulo 4 — Impacto y Contexto (datos externos)

| # | Pantalla | Datos que maneja | Qué muestra |
|---|---|---|---|
| P9 | **Resultados de Encuesta de Percepción** | Agregados de la encuesta (% seguros, % confianza institucional, etc.) por periodo/zona | Vista de solo lectura con resumen agregado por ronda de encuesta (línea base vs. mediciones posteriores) |
| P10 | **Carga de datos SIEDCO (Policía)** | Comparendos por riñas/ruido (Ley 1801), por zona y mes | Formulario de carga/importación (manual o archivo) + tabla de datos cargados |

---

## 6. Dashboard de indicadores (pantalla principal)

El documento fuente lo describe como una sola pantalla dividida en 4 secciones; puede construirse como una vista única con 4 bloques o como 4 tabs. Es la pantalla "home" natural para coordinación y autoridades. Filtro transversal sugerido: **selector de zona/barrio + rango de fechas**, aplicado a las 4 secciones.

| # | Sección | Datos que maneja | Qué muestra |
|---|---|---|---|
| P11 | **A. Termómetro de Convivencia** (visión general) | Agregados de mediación y actividades comunitarias del mes | 3 tarjetas KPI de número grande: Tasa de resolución comunitaria (%), Índice de apropiación del espacio (N° actividades autónomas), Casos gestionados (total) |
| P12 | **B. Mapa de Calor Territorial** | Alertas tempranas geolocalizadas, talleres realizados (geolocalizados), tipo de conflicto por barrio | Mapa interactivo de El Carmen de Bolívar (urbano + rural) con puntos rojos (alertas), puntos verdes (intervención), y gráfico circular/barras de tipología de conflicto por barrio |
| P13 | **C. Eficiencia Institucional** | Meta vs. población impactada, tiempos de respuesta institucional, cumplimiento de compromisos | Gráfico de barras (cobertura pedagógica), indicador de días promedio de respuesta, % cumplimiento de compromisos |
| P14 | **D. Impacto en Seguridad Municipal** | Serie temporal de comparendos (SIEDCO) vs. avance del programa; % seguridad percibida vs. meta anual | Gráfico de líneas (evolución mensual comparendos) + gráfico tipo velocímetro (brecha de percepción actual vs. meta) |

---

## 7. Administración

| # | Pantalla | Datos que maneja | Qué muestra |
|---|---|---|---|
| P15 | **Gestión de usuarios y catálogos** | Usuarios, roles, catálogo de zonas/barrios/veredas, catálogo de instituciones | Tabla CRUD de usuarios + mantenimiento de catálogos usados en los formularios (barrios, instituciones) |

---

## 8. Notas para el diseño (para pasar a Stitch)

- Layout de escritorio: menú lateral fijo con las secciones de este documento, área de contenido con tablas densas y filtros persistentes.
- El **Dashboard de indicadores (P11–P14)** debe ser la pantalla de aterrizaje para los roles de coordinación/autoridades.
- Componentes reutilizables a diseñar una sola vez: tarjeta KPI de número grande (P11), mapa con pines de dos colores (P12), tabla con filtros + columna de estado (P3–P5, P7), matriz editable (P6, P9).
- **Puente con la App Móvil:** las Alertas tempranas capturadas en campo deben aparecer automáticamente como caso pendiente en P7 (Casos remitidos a otras entidades) — validar con backend un mecanismo de sincronización casi en tiempo real.

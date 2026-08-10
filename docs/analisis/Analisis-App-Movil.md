# Análisis funcional — El Carmen Convive: App Móvil (captura en terreno)

> Análisis derivado de dos documentos fuente:
> 1. `Instrumento_Encuesta_ECSC (1).docx` — instrumento de la Encuesta de Convivencia y Seguridad Ciudadana (línea base PISCC).
> 2. `PARA CHACHI INICIAL SEGUIMIENTO.docx` — diseño metodológico y técnico del sistema de Seguimiento y Evaluación (SyE) "El Carmen Convive".
>
> Este documento cubre la **App Móvil**, usada en campo por encuestadores, facilitadores y líderes comunitarios. La contraparte de escritorio está en `Analisis-Dashboard-Administrativo.md`.

---

## 1. Alcance y roles

| Rol | Uso principal en la app móvil |
|---|---|
| **Encuestador** | Diligencia la Encuesta de Convivencia y Seguridad Ciudadana casa a casa |
| **Facilitador de terreno** | Registra talleres/actividades de sensibilización y sus participantes |
| **Líder comunitario / Presidente de JAC** | Reporta actividades comunitarias autónomas, casos de conflicto vecinal y alertas tempranas |

**Dispositivo prioritario:** celular, diseño mobile-first. Contexto de uso: en la calle, casa a casa, muchas veces con conectividad limitada — el diseño debe soportar guardado en borrador y envío diferido.

**Total: 19 pantallas.**

---

## 2. Acceso (2 pantallas)

| # | Pantalla | Datos que maneja | Qué muestra |
|---|---|---|---|
| M1 | **Login** | Usuario, contraseña (o PIN simple) | Acceso rápido optimizado para campo |
| M2 | **Home** | Rol del usuario | Accesos directos grandes tipo botón: "Nueva encuesta", "Registrar taller", "Reportar actividad", "Alerta temprana", según el rol |

---

## 3. Encuesta de Convivencia y Seguridad Ciudadana — wizard de 10 pasos

Formulario multi-paso digitalizado a partir del instrumento en papel, con navegación **condicional** (saltos de módulo según respuestas). El listado/consulta de encuestas ya enviadas vive en el Dashboard Administrativo, no aquí.

| # | Pantalla | Datos que maneja | Qué muestra |
|---|---|---|---|
| M3 | **Control de entrevista** | N° encuesta (autogenerado), fecha, hora inicio, nombre encuestador, comuna/zona, barrio, dirección | Formulario inicial de identificación de la encuesta |
| M4 | **Consentimiento informado** | Texto legal (Ley 1581), respuesta Sí/No | Texto guion + botón aceptar/rechazar. Si "No" → cierra y genera hoja de reemplazo |
| M5 | **Módulo A — Sociodemográfico** | Sexo, edad, estrato (1–4, sin estrato), nivel educativo, si es víctima RUV/conflicto armado | Formulario de selección única. Filtro de edad (<15 años corta la encuesta) |
| M6 | **Módulo B — Percepción de seguridad** | Seguridad percibida (municipio/barrio/día/noche), probabilidad de ser víctima (escala 1–5) | 5 preguntas de opción única tipo escala Likert |
| M7 | **Módulo C — Victimización (12 meses)** | Tabla Sí/No por 6 tipos de delito (hurto persona, hurto vivienda, hurto vehículo, lesiones, amenazas, extorsión); lugar del hecho; uso de armas | Tabla de checks + lógica: si todo "No" salta directo al Módulo E |
| M8 | **Módulo D — Denuncia** | Si denunció (Sí/No), ante qué autoridad, o motivo principal de no denunciar | Formulario condicional (rama D2 o D3 según respuesta) |
| M9 | **Módulo E — Convivencia y capital social** | Tipos de conflicto vecinal (ruido, basuras, mascotas, chismes — multiselección), mecanismo de resolución, confianza en vecinos | Checklist + preguntas de opción única |
| M10 | **Módulo F — Espacio público y entorno** | Matriz de frecuencia (nunca–frecuentemente) para 4 situaciones (drogas/alcohol, pandillas, riñas, venta de drogas); calificación de iluminación y parques (bueno/regular/malo) | 2 matrices tipo grilla de radio buttons |
| M11 | **Módulo G — Confianza institucional** | Matriz de calificación 1–5 (+"no conoce") para Policía, Alcaldía, Fiscalía, Ejército; acción prioritaria sugerida a la Alcaldía | Matriz de calificación + selección única |
| M12 | **Cierre y validación de campo** | Hora fin, observaciones del encuestador, firma | Formulario de cierre |

**Progreso:** mostrar siempre indicador "Paso X de Y" — el número real de pasos visibles varía según los saltos condicionales (C→E, D2/D3, E1→E3).

---

## 4. Registro de actividades del programa (Módulo 1 — Gestión Operativa y Pedagógica)

| # | Pantalla | Datos que maneja | Qué muestra |
|---|---|---|---|
| M13 | **Registro de taller/actividad de sensibilización** | Fecha, barrio/vereda, facilitador, tema, N° asistentes | Formulario de creación de actividad, uso del facilitador en campo |
| M14 | **Caracterización de participantes** | Nombre/ID, edad, género, barrio (por asistente) | Formulario o lista de asistencia digital |
| M15 | **Encuesta rápida de salida (aprendizaje)** | Preguntas cortas de percepción de aprendizaje | Formulario breve post-taller |

---

## 5. Reporte comunitario (Módulo 2 — Mediación y Redes Comunitarias)

| # | Pantalla | Datos que maneja | Qué muestra |
|---|---|---|---|
| M16 | **Ficha de caso de mediación** | Partes involucradas, tipo de conflicto, fecha, mecanismo usado, resultado (resuelto/escalado) | Formulario de registro de caso, para el mediador/enlace en terreno |
| M17 | **Autorreporte de actividad comunitaria** (JAC/líderes) | Tipo de actividad (deportiva, limpieza, asamblea), barrio, N° participantes, fecha | Formulario simple para líderes comunitarios, autogestionado |
| M18 | **Alerta temprana** | Tipo de riesgo (consumo, pandillas, etc.), ubicación, descripción, reportante | Formulario de reporte rápido y urgente (dispara flujo hacia el Módulo 3 en el dashboard) |
| M19 | **Mis reportes** | Reportes/actividades enviados por el propio usuario | Listado personal simple de lo que el usuario ha registrado (estado: enviado/en revisión) |

---

## 6. Notas para el diseño (para pasar a Stitch)

- Mobile-first: botones grandes, poco texto por pantalla, tipografía legible al aire libre.
- Wizard de la encuesta con indicador de progreso visible y navegación hacia atrás segura (sin perder respuestas).
- Guardado en borrador local ante mala conexión, con envío/sincronización diferida y estado visible ("pendiente de enviar").
- Componente reutilizable: matriz de calificación tipo grilla (Módulos F, G) — diseñarlo una sola vez y reutilizarlo.
- **Puente con el Dashboard Administrativo:** la Alerta temprana (M18) debe reflejarse como caso pendiente en "Casos remitidos a otras entidades" del dashboard — es el único flujo que cruza en tiempo real entre las dos apps.

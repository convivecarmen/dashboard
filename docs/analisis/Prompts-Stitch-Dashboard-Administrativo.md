# Prompts para Stitch — Dashboard Administrativo "El Carmen Convive"

> Basado en `Analisis-Dashboard-Administrativo.md`. Pensado para generar el diseño en **Stitch por bloques**, porque su contexto es limitado y si le pides todas las pantallas de una sola vez empieza a alucinar (cambia de paleta, cambia el sidebar, inventa módulos que no existen).
>
> **Cómo usar este documento:**
> 1. Corre primero el **Prompt 0 (Sistema base)** solo — de ahí sale el login + home, que fija la identidad visual y el layout.
> 2. Antes de cada prompt siguiente, **sube/referencia como imagen de contexto la última pantalla generada** (Stitch permite adjuntar una pantalla existente como referencia). Si no puedes adjuntar imagen, pega igual el bloque "Recordatorio de sistema" que abre cada prompt — está diseñado para reforzar la consistencia sin imagen.
> 2. Genera los prompts **en orden** (0 → 6). No saltes de bloque ni le pidas dos bloques en un mismo prompt.
> 3. No modifiques la sección "Recordatorio de sistema" entre prompts — es literal, cópiala igual cada vez. Es lo que evita que Stitch "olvide" la paleta, el sidebar o la tipografía entre pantallas.
> 4. Si Stitch se desvía (cambia colores, cambia el sidebar), no seas condescendiente: le repites el Prompt 0 primero, luego el bloque que fallaba.

---

## 0. Sistema base (ejecutar primero, solo)

```
Diseña la pantalla de LOGIN y la pantalla de HOME (panel principal) de un dashboard web administrativo llamado "El Carmen Convive", una plataforma de seguimiento y evaluación de convivencia y seguridad ciudadana para la Alcaldía de El Carmen de Bolívar (Colombia). La usan: coordinadores del programa, enlaces institucionales (Policía, Comisaría de Familia, Personería) y autoridades municipales. Es una herramienta de gestión pública, seria y confiable, pero moderna y clara — no burocrática ni anticuada.

IDENTIDAD VISUAL (fíjala aquí, se reutiliza en todas las pantallas siguientes):
- Color primario: azul institucional oscuro (tipo #1E3A5F / navy) para sidebar, headers y botones principales.
- Color de acento: verde/teal (tipo #2E8B77) para indicadores positivos, estados "resuelto"/"completado" y acciones de confirmación.
- Color de alerta: naranja/rojo (tipo #D64545) para alertas tempranas, estados "pendiente"/"vencido" y datos negativos.
- Fondo general: gris muy claro (#F5F6F8), tarjetas en blanco con sombra suave y bordes redondeados (8-12px).
- Tipografía: sans-serif moderna tipo Inter, jerarquía clara (títulos bold, texto secundario en gris medio).
- Layout general: sidebar fijo a la izquierda (~240px) con logo/nombre arriba, ítems de navegación con ícono + texto, ítem activo resaltado en el color primario. Barra superior con: nombre de la sección actual, selector de rol/usuario a la derecha con avatar, ícono de notificaciones.

NAVEGACIÓN DEL SIDEBAR (usar EXACTAMENTE estos ítems, en este orden, no agregues ni quites ninguno):
1. Inicio
2. Encuestas
3. Talleres
4. Mediación Comunitaria
5. Articulación Institucional (con submenú: Matriz de Compromisos / Casos Remitidos / Actas del Comité)
6. Impacto y Contexto (con submenú: Resultados de Encuesta / Datos SIEDCO)
7. Dashboard de Indicadores
8. Administración

PANTALLA 1 — LOGIN:
Formulario centrado en tarjeta blanca sobre fondo con el color primario o una imagen sutil institucional. Logo/nombre "El Carmen Convive" arriba, subtítulo "Panel Administrativo". Campos: correo/usuario, contraseña, checkbox "recordarme", botón primario "Iniciar sesión" ancho completo. Enlace pequeño "¿Olvidó su contraseña?".

PANTALLA 2 — HOME / PANEL SEGÚN ROL:
Con el sidebar y topbar ya definidos arriba. Contenido: saludo con el nombre del usuario y su rol, seguido de una fila de 4 tarjetas KPI resumen (número grande + etiqueta): "Encuestas registradas", "Talleres este mes", "Casos de mediación activos", "Alertas pendientes de atención". Debajo, dos accesos directos grandes tipo tarjeta: "Ver Dashboard de Indicadores" y "Revisar casos remitidos". El objetivo es que el usuario vea de un vistazo el estado general del programa al entrar.

Genera ambas pantallas manteniendo exactamente la misma paleta, tipografía y estructura de sidebar/topbar entre ellas.
```

---

## 1. Supervisión de captura de campo (Encuestas, Talleres, Mediación)

```
RECORDATORIO DE SISTEMA (no cambiar): Dashboard "El Carmen Convive". Sidebar fijo izquierdo azul navy (#1E3A5F) con estos 8 ítems: Inicio, Encuestas, Talleres, Mediación Comunitaria, Articulación Institucional, Impacto y Contexto, Dashboard de Indicadores, Administración. Acento verde/teal (#2E8B77) para estados positivos, naranja/rojo (#D64545) para pendientes/alertas. Fondo gris claro (#F5F6F8), tarjetas blancas con bordes redondeados. Tipografía sans-serif tipo Inter. Topbar con nombre de sección + usuario/avatar a la derecha.

Ahora diseña 3 pantallas de LISTADO, todas con el mismo patrón visual: barra de filtros arriba (selects de Zona/Barrio y rango de fechas, más un campo de búsqueda), y debajo una tabla con paginación. Cada fila de tabla debe tener una columna de "Estado" con badge/pill de color (verde = completo/resuelto, naranja = pendiente/incompleto, gris = en revisión).

PANTALLA 1 — Listado de Encuestas Realizadas:
Sección activa en sidebar: "Encuestas". Columnas de la tabla: N° de Encuesta, Fecha, Encuestador, Zona/Comuna, Barrio, Estado (Completa/Incompleta). Encima de la tabla, una fila con 2 tarjetas KPI pequeñas: "Total de encuestas" y "% completadas". Al hacer clic en una fila se abriría el detalle (no es necesario diseñar el detalle en esta pantalla, solo indica visualmente que la fila es clickeable).

PANTALLA 2 — Listado de Talleres Realizados:
Sección activa en sidebar: "Talleres". Columnas de la tabla: Fecha, Barrio/Vereda, Facilitador, Tema, N° de Asistentes. Encima de la tabla, tarjeta KPI destacada de "Cobertura territorial: % de barrios/veredas impactados" con una barra de progreso visual.

PANTALLA 3 — Listado de Casos de Mediación:
Sección activa en sidebar: "Mediación Comunitaria". Columnas de la tabla: Fecha, Barrio, Tipo de Conflicto, Mecanismo Utilizado, Resultado (Resuelto sin escalar / Escalado / En proceso — cada uno con su color de badge). Encima de la tabla, tarjeta KPI destacada "Tasa de resolución comunitaria: % de conflictos resueltos sin intervención policial".

Mantén el mismo sidebar, topbar, paleta y estilo de tabla/badges en las 3 pantallas — deben verse como parte del mismo producto que las pantallas de Login/Home ya generadas.
```

---

## 2. Articulación Institucional (Matriz de compromisos, Casos remitidos, Actas)

```
RECORDATORIO DE SISTEMA (no cambiar): Dashboard "El Carmen Convive". Sidebar fijo izquierdo azul navy (#1E3A5F) con 8 ítems: Inicio, Encuestas, Talleres, Mediación Comunitaria, Articulación Institucional (activo, con submenú abierto: Matriz de Compromisos, Casos Remitidos, Actas del Comité), Impacto y Contexto, Dashboard de Indicadores, Administración. Acento verde/teal (#2E8B77) positivo, naranja/rojo (#D64545) alerta/pendiente. Fondo gris claro (#F5F6F8), tarjetas blancas redondeadas, tipografía tipo Inter, topbar con usuario/avatar.

Diseña 3 pantallas dentro de la sección "Articulación Institucional" (submenú visible y activo en el ítem correspondiente):

PANTALLA 1 — Matriz de Compromisos Interinstitucionales:
Vista de tabla tipo matriz EDITABLE (celdas con apariencia de poder editarse inline, e íconos de lápiz). Columnas: Institución (Policía, Alcaldía, Comisaría de Familia, Personería, JAC, etc.), Compromiso, Responsable, Fecha Límite, Estado (Cumplido/En proceso/Vencido, con badges verde/naranja/rojo). Encima, tarjeta KPI "% de cumplimiento de compromisos" con barra de progreso. Botón primario arriba a la derecha "+ Nuevo compromiso".

PANTALLA 2 — Casos Remitidos a Otras Entidades:
Tabla con columnas: Caso de Origen (con etiqueta indicando si viene de "Alerta temprana" o "Mediación"), Entidad Destino, Fecha de Remisión, Fecha de Atención, Estado (Atendido/Pendiente, badge verde/naranja), Tiempo de Respuesta (en días). Encima, tarjeta KPI destacada "Tiempo medio de respuesta institucional (días)". Las filas que vienen de una Alerta Temprana deben tener un pequeño ícono o etiqueta distintiva en color naranja/rojo para diferenciarlas visualmente (son casos urgentes reportados desde la app móvil de campo).

PANTALLA 3 — Actas del Comité de Convivencia:
Listado en formato de tarjetas o filas de tabla (una por acta), cada una mostrando: Fecha de sesión, N° de asistentes, resumen breve de acuerdos, ícono de adjunto (PDF). Botón primario arriba a la derecha "+ Registrar nueva acta". Al lado del listado (o en modal), un formulario simple de registro con: fecha, lista de asistentes, campo de texto largo para acuerdos, y zona de carga de archivo adjunto.

Mantén sidebar, topbar, paleta, tipografía y estilo de tabla/badges idénticos a las pantallas anteriores del mismo dashboard.
```

---

## 3. Impacto y Contexto (Resultados de encuesta, Datos SIEDCO)

```
RECORDATORIO DE SISTEMA (no cambiar): Dashboard "El Carmen Convive". Sidebar fijo izquierdo azul navy (#1E3A5F), ítem activo "Impacto y Contexto" con submenú: Resultados de Encuesta, Datos SIEDCO. Acento verde/teal (#2E8B77) positivo, naranja/rojo (#D64545) alerta. Fondo gris claro (#F5F6F8), tarjetas blancas redondeadas, tipografía tipo Inter, topbar con usuario/avatar.

Diseña 2 pantallas, ambas de datos agregados/externos (no son formularios de captura repetitiva, son de consulta y carga puntual):

PANTALLA 1 — Resultados de Encuesta de Percepción:
Vista de SOLO LECTURA con selector arriba de "Ronda de encuesta" (ej. Línea base 2026, Medición 2027...) y selector de Zona/Barrio. Debajo, una fila de tarjetas KPI grandes con los indicadores agregados clave: "% que se siente seguro en su municipio", "% que se siente seguro en su barrio", "% que confía en la Policía", "% que confía en la Alcaldía". Debajo, un gráfico de barras comparando estos porcentajes entre la ronda actual y la ronda anterior (línea base vs. medición posterior), para poder ver evolución.

PANTALLA 2 — Carga de Datos SIEDCO (Policía):
Pantalla con dos zonas: (a) arriba, un formulario/zona de carga de archivo (drag & drop de Excel/CSV) con campos manuales alternativos (Zona, Mes, Tipo de comparendo, Cantidad) para carga manual si no hay archivo; (b) debajo, una tabla con el histórico de datos ya cargados: Fecha de carga, Zona, Mes de referencia, N° de comparendos por riñas, N° de comparendos por ruido, Usuario que cargó el dato.

Mantén sidebar, topbar, paleta y tipografía consistentes con las demás pantallas del dashboard ya generadas.
```

---

## 4. Dashboard de Indicadores — Secciones A y B (Termómetro + Mapa de Calor)

```
RECORDATORIO DE SISTEMA (no cambiar): Dashboard "El Carmen Convive". Sidebar fijo izquierdo azul navy (#1E3A5F), ítem activo "Dashboard de Indicadores". Acento verde/teal (#2E8B77) positivo, naranja/rojo (#D64545) alerta. Fondo gris claro (#F5F6F8), tarjetas blancas redondeadas, tipografía tipo Inter, topbar con usuario/avatar.

Esta es LA PANTALLA PRINCIPAL del dashboard, la que ven coordinación y autoridades municipales. Se organiza en 4 secciones navegables por TABS horizontales debajo del topbar: "Termómetro de Convivencia" | "Mapa de Calor Territorial" | "Eficiencia Institucional" | "Impacto en Seguridad Municipal". Debajo de los tabs, un filtro transversal fijo con selector de Zona/Barrio y selector de rango de fechas, que aplica a toda la pantalla.

Diseña las primeras 2 pestañas activas (una captura por cada tab activo):

TAB 1 — "Termómetro de Convivencia" (vista general, de lectura rápida):
3 tarjetas KPI GRANDES, centradas, con número grande y tendencia (flecha arriba/abajo comparado con periodo anterior):
- "Tasa de Resolución Comunitaria" (%) — % de conflictos resueltos por diálogo vecinal sin intervención policial.
- "Índice de Apropiación del Espacio" — número total de actividades comunitarias autónomas del mes.
- "Casos Gestionados" — total de ciudadanos atendidos por las rutas del programa.
Estas 3 tarjetas deben ser el elemento más grande y visualmente dominante de la pantalla, tipo "velocímetros" o números gigantes con ícono.

TAB 2 — "Mapa de Calor Territorial":
Un mapa interactivo grande de El Carmen de Bolívar (casco urbano + zona rural) ocupando la mayor parte del ancho, con:
- Puntos rojos = "Zonas de Alerta Temprana" (riesgos reportados por líderes comunitarios).
- Puntos verdes = "Huella de Intervención" (dónde el programa ya hizo talleres o formó líderes).
- Leyenda flotante en una esquina explicando los colores.
Al costado derecho del mapa (panel lateral angosto), un gráfico circular o de barras horizontales "Tipología de Conflictividad por Barrio" mostrando categorías: Ruido, Basuras, Linderos/Mascotas, Chismes.

Mantén el sidebar, topbar, tabs y filtro transversal idénticos en ambas capturas — solo cambia el contenido debajo de los tabs según cuál está activo.
```

---

## 5. Dashboard de Indicadores — Secciones C y D (Eficiencia + Impacto en Seguridad)

```
RECORDATORIO DE SISTEMA (no cambiar): Dashboard "El Carmen Convive". Misma pantalla del Dashboard de Indicadores del prompt anterior: sidebar fijo azul navy (#1E3A5F), tabs horizontales "Termómetro de Convivencia | Mapa de Calor Territorial | Eficiencia Institucional | Impacto en Seguridad Municipal", filtro transversal de Zona/Barrio + rango de fechas debajo de los tabs. Acento verde/teal (#2E8B77) positivo, naranja/rojo (#D64545) alerta. Fondo gris claro (#F5F6F8), tarjetas blancas redondeadas, tipografía tipo Inter.

Diseña las otras 2 pestañas de esta misma pantalla (deben verse como continuación exacta de las 2 ya generadas antes, mismo sidebar/tabs/filtro):

TAB 3 — "Eficiencia Institucional":
- Gráfico de barras "Cobertura Pedagógica": compara meta de población a sensibilizar vs. población realmente impactada, desagregado por segmento (jóvenes, adultos).
- Tarjeta/indicador destacado "Tiempo Medio de Respuesta Institucional" (días promedio que tardan Policía/Alcaldía/Comisaría en atender una alerta temprana).
- Barra de progreso "Cumplimiento de Compromisos" (% de tareas ejecutadas por las instituciones en las mesas de articulación).

TAB 4 — "Impacto en Seguridad Municipal":
- Gráfico de líneas "Evolución de Comportamientos Contrarios a la Convivencia": eje X meses del año, eje Y número de comparendos policiales (Ley 1801), con la línea idealmente descendente. Usa color naranja/rojo para la línea si sube y verde si baja, o un solo color con relleno degradado.
- Gráfico tipo VELOCÍMETRO (gauge) grande: "Brecha de Percepción de Seguridad" — muestra el % actual de ciudadanos que se sienten seguros comparado contra una meta trazada a fin de año (marcador de meta visible en el velocímetro).

Mantén exactamente el mismo sidebar, tabs, filtro superior y paleta que las 2 pestañas anteriores — las 4 pestañas deben sentirse como una sola pantalla coherente, no como 4 diseños distintos.
```

---

## 6. Administración (Usuarios y catálogos)

```
RECORDATORIO DE SISTEMA (no cambiar): Dashboard "El Carmen Convive". Sidebar fijo izquierdo azul navy (#1E3A5F), ítem activo "Administración" (último ítem del sidebar). Acento verde/teal (#2E8B77) positivo, naranja/rojo (#D64545) alerta. Fondo gris claro (#F5F6F8), tarjetas blancas redondeadas, tipografía tipo Inter, topbar con usuario/avatar.

Diseña la pantalla de Gestión de Usuarios y Catálogos, con navegación interna por 2 tabs: "Usuarios" y "Catálogos".

TAB "Usuarios" (activo por defecto):
Tabla con columnas: Nombre, Correo, Rol (badge de color distinto por rol: Coordinador, Enlace Institucional, Encuestador, Facilitador, Líder Comunitario), Estado (Activo/Inactivo), Última conexión. Botón primario arriba a la derecha "+ Nuevo usuario". Barra de búsqueda/filtro por rol arriba de la tabla.

TAB "Catálogos":
Dos listas administrables lado a lado o en secciones apiladas: (a) "Zonas / Barrios / Veredas" — lista simple editable con botón "+ Agregar", cada ítem con opción de editar/eliminar; (b) "Instituciones" — misma estructura, lista de instituciones (Policía Nacional, Fiscalía, Comisaría de Familia, Personería, JAC, etc.) con editar/eliminar.

Mantén el mismo sidebar, topbar, paleta y estilo de tabla/badges que el resto del dashboard ya generado en los prompts anteriores. Esta es la última pantalla del set — debe verse claramente como parte del mismo producto que el Login y el Home del Prompt 0.
```

---

## Notas de uso

- Si Stitch te deja escoger "editar sobre una pantalla existente" en lugar de generar una nueva desde cero, **úsalo siempre que puedas** en vez de un prompt nuevo — es la forma más confiable de mantener consistencia, más que repetir el texto del recordatorio.
- Si notas que un bloque salió con una paleta o sidebar distinto a los anteriores, no continúes al siguiente bloque: repite ese mismo prompt (o ajústalo) hasta que calce, porque el error se arrastra y se amplifica en los bloques siguientes.
- El orden de los 7 bloques no es arbitrario: va de las pantallas más simples/genéricas (login, listados) a las más complejas (dashboard de indicadores con mapas y gráficos), para que Stitch "aprenda" el sistema visual con lo fácil antes de enfrentarlo a lo difícil.

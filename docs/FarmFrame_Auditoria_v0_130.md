# FarmFrame · Auditoría v0.130 (parche sobre la v0.110)

## Cambios desde la v0.110
- ✅ **v0.111** Filas de texto + botón (Seguimiento, Inicio, Advisor, lista de builds) ya no se deforman; «Where to farm» en una parte o ítem sin drops lleva a la página de la parte/ítem con reliquias; aviso en Fuentes de datos cuando Supabase no responde.
- ✅ **v0.112** Editor de mods rehecho mobile first: cabecera (capacidad, Forma, Auto polarize, Reset), huecos especiales, 8 huecos en 4 columnas, hoja inferior para elegir mods.
- ✅ **v0.113** Forma de los huecos especiales contado; compartir/importar build como código `FF1.`.
- ✅ **v0.114** Avisos de la build (capacidad, duplicados, rango, huecos, compatibilidad…) traducidos a los 9 idiomas; el texto inglés se conserva para pruebas y para la IA.
- ✅ **v0.115** Maestría y Standing se sincronizan y se exportan, sin riesgo de borrar progreso (ver CHANGELOG). **Falta probarlo con dos dispositivos y una cuenta real.**
- ✅ **v0.116** Supabase: guía para restaurar o rehacer (`docs/SUPABASE_DESDE_CERO.md`), despliegue por variables de GitHub, workflow que lo mantiene despierto. **Sin ejecutar aún en GitHub.** El proyecto original se pausó por inactividad: el 🟡 «Redesplegar build-analysis» pasa a depender de tener proyecto activo.
- ✅ **v0.117** Explorar → Mods con filtros por polaridad y calidad, orden por coste y 2 columnas en móvil (cierra el faltante «filtros por polaridad / coste / calidad en la lista de mods»; el comparador pasa a la v0.118). **Sin verlo renderizado.**
- ✅ **v0.118** Comparador de mods (hasta 3, tabla lado a lado, compartible por enlace). Cierra el último faltante de §4 que se podía hacer sin datos externos. **Sin verlo con mods reales.**
- ✅ **v0.119** Herramientas sin red en `tools/offline/` (ver `docs/ENTORNO_CLAUDE.md`): 403 pruebas ejecutadas con un sustituto de vitest (todas pasan) y la app real compilada y abierta en Chromium en 15 pantallas × 4 anchos (60 de 60 sin desborde ni pantalla de error, con datos sintéticos). Confirma en la app real: Seguimiento, editor de mods, hoja de mods, filtros y comparación, y «Where to farm» → página de la parte.
- ✅ **v0.130 (extra 9)** **Marcos originales de mods incluidos** (10 imágenes preparadas, ~870 KB) con tres calidades nuevas (Galvanized, Umbral, Peculiar). Legendary usa el marco de Primed (corregido con la captura de la wiki). **Sin probar con el catálogo real ni en un móvil real; derechos de las imágenes sin verificar.**
- ✅ **v0.130 (extra 8)** Uso diario: **deshacer/rehacer**, **duplicar build**, **atajos** al mantener pulsado el icono, aviso de **versión nueva** y **enviar este error** desde la pantalla de fallo (la forma más rápida de enterarte de fallos en la beta). 528 pruebas, 19 flujos de navegador. **Sin probar en un móvil real ni contra el Supabase real.**
- ✅ **v0.130 (extra 7)** **Revisión de seguridad ASVS nivel 1** (`REVISION_ASVS_v0_130.md`): sin fallos graves; contraseña mínima 12 (había 10 y un aviso que decía 6); 4 acciones tuyas en paneles. **Pruebas de navegador en el CI** (`e2e/`, 19 flujos, no bloquean). El service worker guarda la portada al instalarse. Evaluación de herramientas (`HERRAMIENTAS_EVALUADAS_v0_130.md`). **El E2E no se ha ejecutado contra un build real de Vite ni en GitHub.**
- ✅ **v0.130 (extra 6)** Imagen de vista previa al compartir el enlace (`og.png`) y enlace de comunidad opcional (variable `COMMUNITY_URL`). Estimación de coste por análisis de IA en la guía (sección 8 bis). **Sin probar en chats reales.**
- ✅ **v0.130 (extra 5)** Ideas del vídeo de herramientas de animación (sin añadir esas herramientas): **guardar build y Baro como imagen** (PNG en el navegador, sin subir nada), curvas de animación en CSS y gráfico que se dibuja, etiqueta **BETA** con sección «qué esperar». Cierra «Compartir builds: texto» (queda importar desde captura) y el resumen semanal solo para Baro. **Sin probar en un móvil real.**
- ℹ️ **Estado de verificación de la v0.130:** 530 pruebas en 103 archivos pasando en mi entorno (con el sustituto de vitest), 0 errores de tipos propios, 91 pantallas sin texto fijo, barrido de accesibilidad de 43 rutas sin hallazgos y 12 pantallas de navegador nuevas. **Nada de esto sustituye a `npm run report` en tu PC.**
- ✅ **v0.130 (extra 4)** **Mods de facción** en la prueba de daño (multiplican el daño total; solo cuentan contra su facción exacta; confirmado con el wiki). Pendiente: Kuva Grineer, Corpus Amalgam e Infested de Deimos (el wiki dice que sí les afectan; depende de cómo los nombren los datos), estados/daño continuo, cabezazos, mods condicionales.
- ✅ **v0.130 (extra 3)** Prueba de daño de **cuerpo a cuerpo** (golpe básico; sin combos ni posturas) y **Riven personalizado** (tú escribes las estadísticas; es un mod normal que ocupa un hueco; nunca aparece como algo que farmear). **Sin probar con datos reales de melé ni con un Riven real del juego.** Pendiente: estados y daño continuo; tabla de nivel base de enemigos (hace falta `Module:Enemies/data` del wiki).
- ✅ **v0.130 (extra 2)** Enemigos guardados en la prueba de daño (hasta 12, solo en el dispositivo). Revisado: «los Forma de huecos especiales no se cuentan» **ya estaba resuelto** (`requirements` los cuenta). **Archon Shards no se modelan a propósito**: no hay una fuente fiable y completa de sus efectos (el wiki avisa de que la página puede estar incompleta).
- ✅ **v0.130 (extra)** La IA del análisis puede usar un proveedor gratuito compatible con OpenAI (secretos `AI_PROVIDER`, `AI_API_KEY`, `AI_BASE_URL`, `AI_MODEL`); Anthropic sigue por defecto. Enlace para compartir builds y copiar como texto (cierra el «Compartir builds: enlace y texto»; falta importar desde captura). **Sin probar con un proveedor real.**
- ✅ **v0.130 (ampliada)** Además: la prueba de daño se envía a la IA (hay que **volver a desplegar `build-analysis`**), comparar builds (`/builds/compare`) con gráfico de tiempo para matar, página Novedades (`/news`), inclinación de cartas de mods y app instalable con modo sin conexión (`sw.js`, solo para lo ya abierto). 479 pruebas OK. **Sin probar en real:** instalación y recarga sin conexión en https, la inclinación con el dedo, y la respuesta de la IA con el nuevo dato.
- ✅ **v0.130** Asistente: «mods for <arma>» (propios del arma y generales de su clase agrupados por efecto: crítico, estado, multidisparo, cadencia, cargador, recarga, elementos, daño; sin ranking; sin mods de facción, postura, aura ni Riven). Cierra el «Armas: pendiente» de la v0.128. Además, **números y horas siguen el idioma elegido** en 20 archivos (antes usaban el formato del navegador). 456 pruebas OK aquí; barrido de accesibilidad 43 rutas con 0 hallazgos. **Falta verlo con los datos reales** (nombres de compatibilidad de las armas).
- ✅ **v0.129** Revisión de accesibilidad automática (43 rutas, 0 hallazgos tras corregir): id duplicado que rompía una pestaña de Guías, niveles de títulos, tamaño táctil de enlaces y contraste. «fissures right now» ya encuentra Fisuras. Falta probar con lector de pantalla y teclado.
- ✅ **v0.128** Asistente: «mods for <Warframe>» (propios del Warframe y generales agrupados por efecto, sin ranking) y preguntas de seguimiento («and where do I get it?»). Probado con datos de prueba; falta probarlo con los datos reales. Armas: pendiente.
- ✅ **v0.127** Marcos de imagen opcionales para las cartas de mods (`src/assets/modframes/`, modos `overlay` y `slice`). Probado con marcos sintéticos, no con imágenes reales.
- ✅ **v0.126** `public/_headers` y `docs/CLOUDFLARE_PAGES.md`: cabeceras de seguridad opcionales (no embeber el sitio, permisos del navegador, HSTS) si se aloja en Cloudflare Pages (gratis). Sin desplegar.
- ✅ **v0.125** Primeros resultados reales: compilación y 427 pruebas OK con las herramientas reales, **`schema.sql` se ejecutó bien** y 24 de 26 controles de seguridad pasan. Los 2 fallos son funciones antiguas sin redesplegar (`market` antigua, `worldstate` sin desplegar). `aura` real puede ser lista (Jade); `stancePolarity` puede ser `universal` (corregido). Alerta de React Router: no afecta (modo declarativo).
- 🟡 **Pendiente tras los reportes:** redesplegar las 3 funciones; variables `SUPABASE_URL`/`SUPABASE_KEY` en GitHub antes de publicar; probar con sesión el borrado, la restauración y `/admin`; activar `pg_cron`; subir React Router a 7.18 en un paso aparte.
- ✅ **v0.124** Borrado de cuenta recuperable (30 días) o inmediato, historial anónimo, visitantes conectados, `/admin`, números de error uniformes, caché y límite hacia warframe.market, dirección del proyecto fuera del código, informe legal, y Asistente local (`/assistant`) sobre el motor de búsqueda. **El SQL no se ha ejecutado.**
- ✅ **v0.123** Auditoría de seguridad del backend (`docs/SEGURIDAD.md`): cuota diaria de la IA, funciones públicas con CORS y límites, esquema endurecido, CSP, borrado de cuenta, contraseña mínima de 10, Dependabot, script `tools/security-smoke.mjs`. **El SQL y todo lo que toca Supabase real están sin ejecutar.**
- ✅ **v0.122** `tools/report.mjs`, `tools/check-data.mjs` y `docs/PRUEBAS_ESTA_NOCHE.md`: un comando por archivo de reporte para devolverme. Sin ejecutar con red real.
- ✅ **v0.121** Barrido de las 41 rutas en 320, 768 y 1280 px: 123 pantallas sin desborde, sin pantalla de error y sin errores de script (datos sintéticos, solo Chromium).
- ✅ **v0.120** Barrido de las 41 rutas a 320 px (todas bien), polaridad nativa del Aura aceptada como valor o como lista, banderas de idioma en una fila, polaridades nativas del editor como chips.
- 🟡 `aura` (Warframes): la página de detalle ya lo lee como valor o lista, lo que apunta a que existe en los datos reales; `stancePolarity` confirmado en el modelo de armas cuerpo a cuerpo. Falta comprobarlo con el JSON real.
- 🟡 Terminología: en huecos especiales el juego usa «Aura Forma» / «Stance Forma», no «Omni Forma»; el contador los llama Omni.
- ℹ️ «Exportar e importar progreso» **ya existía** en Perfil (el faltante del §5 estaba desactualizado).
- 🟡 Siguen sin hacerse: Import from Image, huecos de Riven y Archon Shards, revisión nativa, redeploy de `build-analysis`.
- 🟡 **Nada de esto se ha visto aún dentro de la app real**: solo sintaxis, tipos con definiciones simuladas, lógica ejecutada con datos de ejemplo y maquetas en Chromium.

## Qué probar esta noche (y qué mandar)
Ver la lista en la conversación; en cada punto basta con decir «OK» o «falla» + captura o el texto del error.

---


Fecha de la auditoría: 2026-10-26 · Versión auditada: **0.110.0** · Anterior: `AUDITORIA_V094.md`

**Cómo leerla.** Cada parte tiene tres listas:
- ✅ **Completado**: existe, funciona según lo comprobado y dice cómo se comprobó.
- 🟡 **Pendiente**: hay algo hecho a medias, decidido y no aplicado, o hecho pero sin verificar.
- ❌ **Faltante**: no existe todavía.

Al final hay **riesgos abiertos**, **futuras actualizaciones** (ideas nuevas, ordenadas) y un **plan de verificación** para ti.

---

## 0. Qué está verificado y qué no (léelo primero)

| Nivel | Qué cubre | Evidencia |
|---|---|---|
| **A. Verificado en tu PC** | Hasta la **v0.107**: `npm ci`, `typecheck` sin errores, **396 pruebas pasando en 76 archivos**, `vite build` correcto | Tu salida pegada en la conversación |
| **B. Verificado solo en mi entorno** | v0.108 a v0.110 | Sintaxis de los 253 archivos de `src`; todas las claves `t("…")` existen; 0 nombres sin usar; un comprobador de tipos con definiciones mínimas de React y del router que da 0 errores del proyecto; pruebas puras (`build`, `calc`, `damage`, `enemyScaling`, `modTier`…) ejecutadas en node con un ejecutor mínimo, no con vitest; cartas y huecos de mod dibujados en un navegador real con el CSS del proyecto (con ilustraciones de relleno) |
| **C. No verificado nunca** | Pantallas en el navegador con datos reales; sincronización con tu Supabase; la IA tras redesplegar; las traducciones por hablantes nativos; los campos reales de las armas en la prueba de daño | Nadie lo ha ejecutado |

> La v0.110 añade una prueba nueva (cobertura global de traducción) que **tú todavía no has corrido**.

---

## 1. Resumen ejecutivo (cifras medidas)

| Dato | v0.94 | v0.110 |
|---|---|---|
| Archivos en `src` / de código / de pruebas | — | 253 / 179 / 76 |
| Pantallas (`pages`) / componentes sueltos | — | 39 / 39 |
| Módulos de lógica (`lib`) | — | 81 |
| Archivos de datos escritos a mano (`data`) | — | 12 (289 KB de fuente) |
| Rutas | — | 32 |
| Fuentes en el registro | — | 29 |
| Claves de traducción por idioma | 820 | **1.554** (ruso 1.608 por las formas de plural) |
| Idiomas | 9 | 9 |
| Texto fijo en inglés en pantallas (auditor) | 463 en 43 pantallas | **0 en 80 de 80 archivos** |
| Entradas del CHANGELOG | — | 98 |
| Tablas / reglas de seguridad (Supabase) | — | 2 tablas, RLS activado en las 2, 5 políticas |

**Semáforo por área** (🟢 sólido · 🟡 funciona pero con pendientes · 🔴 hueco importante)

| Área | Estado |
|---|---|
| Interfaz en 9 idiomas | 🟢 interfaz completa · 🟡 prosa y revisión nativa |
| Farmeo, reliquias, rotaciones, mercado | 🟡 no se revisó la lógica a fondo en esta ronda |
| Mods y cartas | 🟢 diseño · 🟡 con arte real sin ver |
| Builds (editor, huecos, IA) | 🟢 · 🟡 forma de huecos especiales e IA sin probar |
| Prueba de daño y escalado de enemigos | 🟡 (estimación; cuerpo a cuerpo, estados y más, faltan) |
| Cuentas y sincronización | 🟡 sin probar contra Supabase real |
| Rendimiento | 🟡 un archivo de 554 kB |
| Accesibilidad | 🟡 sin medir en esta ronda |
| Pruebas automáticas | 🟢 396 pruebas · 🟡 sin pruebas de navegador |

**Las 8 prioridades** (detalle en el §13):
1. Correr `npm ci && npm run typecheck && npm test && npm run build` con la v0.110.
2. Probar en el navegador las pantallas nuevas desde la v0.95 (guía del §14).
3. Ver cómo se llena la prueba de daño con un arma real.
4. Redesplegar `build-analysis` y probar la IA en otro idioma.
5. Probar la sincronización con Supabase (dos navegadores, cambio de cuenta).
6. Revisión nativa de las traducciones, empezando por los términos del juego.
7. Partir el archivo `imgindex` (554 kB).
8. Decidir si se traduce la prosa larga de los archivos de datos.

---

## 2. Datos y fuentes

**✅ Completado**
- Registro de **29 fuentes** con nivel de confianza A–F, alternativa y estado de salud por conjunto de datos (`sources.ts`, `health.ts`, `probe.ts`); la página *Fuentes de datos* está traducida (v0.110).
- Cada pantalla de contenido escrito a mano cita su fuente y la fecha de lectura (wiki con fecha, p. ej. sindicatos 2026-10-09, escalado 2026-10-24, daño 2026-10-25).
- El escalado de enemigos y las reglas de daño salen de páginas del wiki leídas (no de memoria) y quedan documentadas (`docs/ESCALADO_ENEMIGOS.md`, `docs/DAMAGE_TEST.md`).
- Las filas de las tablas de botín se cachean **por idioma** (antes quedaban en el idioma de la primera carga).

**🟡 Pendiente**
- **Comprobar los campos reales de las armas** (`damagePerShot`, `fireRate`, `criticalChance`…): leídos con la misma tabla y heurística que la ficha de objeto, pero nunca vistos con datos reales aquí.
- Los modificadores de daño por clase de enemigo vienen de la copia comunitaria WFCD y **pueden ser anteriores a la actualización 36**.
- **Licencia del wiki**: falta comprobarla y poner la atribución de forma visible.
- `pct()`, `releaseDate` y `vaulted` del catálogo (riesgo R6 de la v0.94) siguen sin contrastar con el JSON real.

**❌ Faltante**
- **Nivel base de cada enemigo**: no hay fuente estructurada que yo pueda abrir (el wiki lo guarda por enemigo y bloquea los accesos automáticos).
- Lista estructurada de **Prime Access** actual (solo hay una señal indirecta en las noticias del estado del mundo).
- Datos de **arcanos, Incarnon y armas** desde el *Public Export* oficial o `warframe-public-export-plus`: identificados como fuente, no integrados.
- Fuente para **adversarios, puertas de misión y Rango 40** (no se buscaron).

---

## 3. Búsqueda

**✅ Completado**
- Búsqueda multilingüe con diccionario de nombres de menú en 8 idiomas.
- **R1 de la v0.94 resuelto**: el buscador ya no importa los 8 diccionarios completos; un archivo generado de 6 KB (`menuTerms.ts`, `scripts/gen-menu-terms.mjs`) lo sustituye, con prueba de sincronía. Tu build de v0.107 lo confirma: los diccionarios salen como trozos separados (36–70 KB cada uno) y el paquete principal es de 132 KB.
- 9 archivos de pruebas de búsqueda (incluidas las doradas y 48 casos multilingües).

**🟡 Pendiente**
- No se midió si los **nombres de objetos** se encuentran escribiéndolos en otros idiomas (los nombres vienen del catálogo en inglés).
- Vocabulario de intenciones (`smartSearch`, `lexicon`) en inglés y los 8 idiomas: cobertura no auditada en esta ronda.

**❌ Faltante**
- Búsqueda dentro de la prueba de daño / enemigos por facción o tipo de salud.

---

## 4. Idiomas

**✅ Completado**
- **9 idiomas con 1.736 claves cada uno**, sin faltas respecto al inglés; **formas de plural** correctas por idioma (el ruso tiene 3: one / few / many).
- Auditor propio: **0 cadenas fijas en 80 de 80 archivos**, con una **prueba permanente** que falla si una pantalla nueva añade texto sin traducir.
- Carga perezosa por idioma; pruebas de lógica traducida (`libI18n.test.ts`: dificultad de partes, drops, rangos, nombres de grupos de maestría, notas de partes).
- Frases con componentes dentro (precios, enlaces) con el ayudante `rich()` para respetar el orden de palabras de cada idioma.
- La respuesta de la IA puede pedirse en tu idioma (lista cerrada de 9; ver §8).

**🟡 Pendiente**
- **Ninguna traducción la ha revisado un nativo.** Hay errores míos ya encontrados y corregidos (doble negación en ruso, genitivo del día en ruso, un orden de tipos de daño mal supuesto). Los términos que el juego localiza (Subsumir/Infundir, Metamorfosis, Penitencia, Aura/Postura, Archon…) son los más arriesgados.
- **Inglés visible desde la lógica** (no lo detecta el auditor de pantallas): avisos de `build.ts` (17 mensajes de capacidad, duplicados, rango, huecos especiales), etiquetas de estadísticas de `calc.ts` (Builds), descripciones del registro de fuentes (`sources.ts`, ~66 frases), `vendor.ts`, `probe.ts`, resultados de `search.ts`.
- **Prosa larga en archivos de datos**: Helminth, Railjack, métodos de farmeo, notas de sindicatos, guías, lore (`lore.ts`, 47 frases), descripciones del catálogo.
- ~~Fechas y números usan el formato del navegador~~ → resuelto en la v0.130 (salvo la etiqueta de día de Rotaciones, que tiene sus propias opciones). Falta revisarlo a ojo en cada idioma.
- El origen que se guarda en Seguimiento ("Parte de X", "Página del objeto") se escribe en el idioma del momento y no cambia si luego cambias de idioma (convención ya existente).

**❌ Faltante**
- Proceso de revisión nativa (glosario de términos del juego por idioma, formulario de correcciones).
- Nombres de objetos, mods y habilidades localizados como en el juego (hoy van en inglés).

---

## 5. Inicio, metas, seguimiento, roadmap, planificador

Pantallas: Inicio, Hoja de ruta, Seguimiento, Plan de farmeo, Planificador, Perfil.

**✅ Completado**
- Todas traducidas (auditor en verde) y con sus pruebas de lógica (`goals`, `track`, `planner`, `advisor`, `farmNow`, `unlock`, `reqs`).
- Tarjetas de «qué farmear ahora» (`OppList`): etiqueta, reliquias exactas, fisuras activas, objetivos, «¿Por qué esto?» (v0.101).

**🟡 Pendiente**
- **No se revisó la lógica de planificación en esta auditoría**; solo su traducción.
- Pantallas probadas en navegador: ninguna de las cambiadas desde la v0.95.

**❌ Faltante**
- Exportar e importar el progreso como archivo.
- Avisos (notificaciones) cuando una fisura, el Baro o una alerta coincide con tus objetivos.

---

## 6. Farmeo: reliquias, drops, partes, recursos, métodos, mundo

Pantallas: Reliquias, Farmeo por objeto, Buscador de recursos, Partes, Recursos, Métodos, Rotaciones, Fisuras, Invasiones, Alertas, Baro, Vendedores, Descendia.

**✅ Completado**
- **Interfaz traducida** en todas (v0.97–v0.109): Farm, SetFarm, Finder, Partes (dificultad, mercado, estadísticas), Recursos, Métodos (interfaz), Alertas, Descendia, K-Drives…
- Fuentes de botín con nombre traducido, tipo y nota por idioma (`drops.ts`); caché de filas por idioma.
- Dificultad de las partes con sus explicaciones en 9 idiomas, probada.

**🟡 Pendiente**
- **Contenido de los métodos de farmeo** (`src/data/methods.ts`, 42 KB): títulos, pasos y notas siguen en inglés.
- El ranking de farmeo **no usa velocidad de misión** (lo dice la propia pantalla): los datos no la traen.
- Resumen «No incluido: …» de las tablas usa estados como texto minúsculo traducido; no revisado visualmente.

**❌ Faltante**
- Estimaciones de tiempo o de «runs hasta X» con datos de la comunidad (no hay fuente verificada).

---

## 7. Catálogo, fichas de objeto y mods (cartas)

**✅ Completado**
- **Cartas de mod** con marco por calidad dibujado en CSS: bronce, plata, oro, platino, **Amalgam, Archon, Riven** (más brillo para Primed); coste y polaridad juntos, rangos, banda del nombre; variantes normal, grande y compacta (v0.104).
- Lógica de calidad probada (`modTier.test.ts`, 4 pruebas).
- Lista de cada categoría con filtro Prime / normal, ficha del objeto, selector de mods, mods de compañeros: todo traducido.

**🟡 Pendiente**
- Las cartas se vieron con **ilustraciones de relleno**: falta ver cómo queda el **arte real** bajo cada marco.
- Estadísticas, datos y descripciones de la ficha vienen del catálogo en inglés.
- Contraste de colores de los marcos y de los pares ya señalados (R9) sin medir.

**❌ Faltante**
- Comparador de mods, filtros por polaridad / coste / calidad en la lista de mods, bonificaciones de conjunto.
- Modelos 3D de los objetos: **descartado por ti** (mucho trabajo); ver el §12 para la alternativa barata.

---

## 8. Builds

**✅ Completado**
- Editor con **cuadrícula de cartas compactas** (una por hueco, rango − / +, hueco vacío con su polaridad).
- **Huecos especiales Aura, Stance y Exilus** (v0.105): bordes discontinuos de color; Aura y Stance dan capacidad (doble si coincide la polaridad, un 25 % menos si no, según el wiki actual); Exilus gasta capacidad y exige la marca de utilidad; el selector filtra por hueco. Arregla que antes un melé no podía colocar un mod de Stance.
- Cálculo de capacidad, duplicados, rango, mods que faltan, endo, Forma, arcanos; pruebas `build` (7) y `build.special` (6).
- **Panel de IA** traducido; el idioma se envía al servidor (v0.109) con lista cerrada de 9 y caída a inglés; probado el filtro con valores raros.

**🟡 Pendiente**
- **Redesplegar `build-analysis`** para que la IA conteste en tu idioma; hasta entonces sigue en inglés. La respuesta real no se ha podido probar.
- ~~Los Forma de los huecos especiales no se cuentan~~ → ya se cuentan.
- Si los datos no traen la marca de utilidad de Exilus, la build avisa («no se puede confirmar»).
- Avisos de la build y etiquetas de estadísticas: **inglés** (ver §4).
- La IA recibe los mods y los huecos especiales, pero **no el resultado de la prueba de daño**.

**❌ Faltante**
- Hueco de **Riven** y huecos de **Archon Shards**.
- Reglas de **adaptadores y Exilus de armas** más allá de lo modelado.
- Compartir o importar una build (enlace, texto o imagen).

---

## 9. Prueba de daño y escalado de enemigos (roadmap)

**✅ Completado**
- **Escalado por nivel** (`enemyScaling.ts`, 11 pruebas): salud y escudos por facción con la mezcla entre diferencias de nivel 70 y 80 en binary32, armadura con tope 2.700 y mínimo 200, Overguard, daño, afinidad, Eximus y salud efectiva. Calculadora en la página Enemigos.
- **Motor de daño** (`damage.ts`, 10 pruebas con los ejemplos numéricos del wiki): daño base modificado, elementos calculados sobre eso y combinados de dos en dos por orden de hueco, crítico medio lineal, multishot, cadencia, cargador y recarga, fórmula de armadura con el modificador de clase, escudos aparte, daño por golpe, DPS con y sin recarga, disparos y **tiempo para matar**.
- **Panel bajo la build** (primaria y secundaria): enemigo elegido o escrito, grupo, niveles, Eximus, estadísticas del arma editables, tabla por tipo de daño, líneas de mod no contadas, límites y fuente visibles (v0.106).
- Lectura del arma sin inventar: si faltan daño o cadencia, el panel entra en **modo manual**.

**🟡 Pendiente**
- **No contrastado con valores del juego** (solo ejemplos hechos a mano del wiki): todo es estimación.
- Campos reales de las armas y modificadores de enemigos de la copia comunitaria sin verificar (§2).
- Nivel base del enemigo: **campo manual**.
- Solo cuenta mods "+N % estadística" y elementos/físicos simples; los condicionales se listan como no contados.

**❌ Faltante** (el panel lo avisa)
- **Cuerpo a cuerpo** (combos, posturas, velocidad de ataque).
- **Estados y daño continuo** (corte, calor, toxina, electricidad…).
- Disparos a la cabeza y puntos débiles, mods de facción, mods condicionales.
- Reducción de armadura, bloqueo y desborde de escudos, Overguard, Senda de Acero, cuantización de daño.
- Modos de disparo alternativos, daño en área / varios enemigos, arcanos y rivens en el cálculo.

---

## 10. Enemigos y mercado

**✅ Completado**
- Enemigos: salud, escudo, armadura, débil a / resiste, botín; calculadora de escalado; traducido.
- Mercado: precio del set completo y comparación con comprar las piezas, precio de mod por rango, consulta bajo demanda (v0.100).

**🟡 Pendiente**
- Descripciones y nombres de facción vienen en inglés de los datos.
- Comportamiento del mercado ante límites de peticiones o bloqueo: no probado aquí.

**❌ Faltante**
- Historial de precios, alertas de precio.
- Base de enemigos con niveles de aparición por misión.

---

## 11. Contenido: Maestría, Sindicatos, K-Drives, Helminth, Guías, Lore, Parches, Descendia

**✅ Completado**
- **Maestría**: lista con rangos y nombres de grupo traducidos, grupos de Steel Path, Intrínsecos y Fundadores.
- **Sindicatos**: calculadora de reputación y rango con días hasta la meta (plurales por idioma), escalera de rangos, ofertas por rango, Nightwave.
- **K-Drives, Helminth (interfaz), Guías, Lore, Descendia, Notas de parche**: interfaz traducida y con fuentes citadas.

**🟡 Pendiente**
- **Cifras escritas a mano** (sindicatos, K-Drives, Helminth, Descendia) con fecha: el juego las cambia; la tabla del Helminth se leyó de capturas del wiki.
- Prosa en inglés: Helminth, Railjack, guías, lore, notas de sindicatos.
- Las propias **notas de parche** vienen de una fuente externa y no se traducen.

**❌ Faltante**
- **Rango 40 y progresión universal de equipo** (del roadmap original): sin fuente verificada.
- Adversarios (Kuva Lich, Sisters), cazas de Archon, Circuito de Duviri, Netracells, 1999.

---

## 12. Cuentas, sincronización, informes, seguridad y privacidad

**✅ Completado**
- Inicio de sesión opcional con Supabase; **RLS activado en las 2 tablas** (`user_state`, `data_reports`) con 5 políticas; protecciones de sincronización con pruebas (`syncGuard`, `syncPush`, `cloud`).
- Formulario de informes de datos con categorías guardadas en inglés (para poder leerlas juntas) y límite de uso en el navegador.
- Enlaces externos con `noopener` / `noreferrer`; el proyecto no usa `dangerouslySetInnerHTML`.
- Función de IA con **lista cerrada de idiomas**: texto libre del cliente nunca llega al prompt.
- Notas de seguridad en `docs/SAFE_BROWSING.md` y `docs/DEPLOY_FUNCTIONS.md`.

**🟡 Pendiente**
- **Sincronización sin probar contra Supabase real** (R3): comparación por `updated_at`, dos navegadores, cambio de cuenta.
- **R7**: sin límite SQL de tamaño de `user_state`; el límite de informes es solo del navegador.
- **R8**: `npm ci` avisa de **8 vulnerabilidades (5 moderadas, 1 alta, 2 críticas)**. No he comprobado cuáles son de desarrollo y cuáles de producción (la auditoría anterior hablaba de 6 de desarrollo y 2 moderadas de React Router 6 en producción).
- Aviso de `esbuild` por script de instalación bloqueado: no impidió nada en tu corrida.
- Sin política de contenido (CSP) revisada en esta ronda.

**❌ Faltante**
- Límite de informes del lado del servidor.
- Registro de errores en producción (más allá del formulario manual).

---

## 13. Rendimiento y tamaño

Datos de **tu build de la v0.107**:

| Pieza | Tamaño (comprimido) |
|---|---|
| Paquete principal `index` | 132 kB (47 kB) |
| `react` | 165 kB (54 kB) |
| `supabase` | 227 kB (59 kB) |
| **`imgindex`** | **554 kB (148 kB)** ← Vite avisa de que supera los 500 kB |
| Diccionario por idioma | 36–70 kB (24–29 kB), solo se carga el elegido |
| `syndicateWiki` | 129 kB (21 kB) |
| CSS | 67 kB (14,8 kB) |

**✅ Completado**
- Carga perezosa por pantalla y por idioma; R1 resuelto.

**🟡 Pendiente**
- **Partir `imgindex`** (554 kB): no lo causaron cambios recientes; hay que medir cómo se usa antes de decidir.
- `syndicateWiki` (129 kB) es datos escritos a mano que se podría cargar bajo demanda.
- El chunk de Builds ha crecido desde tu medición (huecos, cartas, prueba de daño): **no remedido**.

**❌ Faltante**
- Presupuesto de rendimiento medido (Lighthouse) y medición en móvil de gama baja.

---

## 14. Accesibilidad y móvil

**✅ Completado**
- Verificado por escaneo del código: **todas las imágenes tienen `alt`**; los botones nuevos llevan `aria-label`; los selectores de huecos usan `aria-pressed`; la animación del Riven respeta `prefers-reduced-motion`.
- Cuadrículas pensadas para **390 px de ancho**; la cuadrícula de builds queda en 2 columnas sin desbordes (comprobado en un navegador real).
- Estados de foco (`focus-visible`) definidos en el CSS.

**🟡 Pendiente**
- **Contraste (R9)**: sin recomprobar; los marcos de las cartas y los colores de Aura / Stance / Exilus no se midieron.
- Hay elementos con `onClick` en contenedores no interactivos: revisar que tengan teclado y rol.
- No se probó con lector de pantalla ni solo con teclado en esta ronda.

**❌ Faltante**
- Auditoría de accesibilidad con herramienta (axe / Lighthouse).
- Modo de alto contraste.

---

## 15. Pruebas y herramientas

**✅ Completado**
- **396 pruebas en 76 archivos** pasando en tu PC (v0.107), con 346 bloques `it()` (los demás salen de casos en bucle).
- Pruebas nuevas desde la v0.94: `build.special`, `damage`, `enemyScaling`, `modTier`, `menuTerms`, ampliación de `libI18n`, cobertura global de traducción.
- Scripts propios: auditor de traducción, medidor de cobertura, generador de términos de menú.

**🟡 Pendiente**
- La v0.108–v0.110 no pasó por tu `npm test`.
- Las pruebas de `damage` y `build.special` comprueban valores hechos a mano; no hay valores del juego.

**❌ Faltante**
- **Pruebas de navegador** (flujos reales, cartas, cambio de idioma).
- Pruebas visuales de las cartas por calidad.
- Integración continua (compilar, tipar y probar en cada cambio).

---

## 16. Documentación y despliegue

**✅ Completado**
- 15 documentos en `docs/` (traducción, escalado, daño, huecos, cartas, despliegue, seguridad, auditorías); CHANGELOG con 98 entradas honestas sobre qué se verificó.

**🟡 Pendiente**
- Actualizar la **guía de pruebas en PC** (`FarmFrame_Pruebas_PC.md`) con lo nuevo: cartas, huecos, prueba de daño, calculadora de escalado, IA en tu idioma.
- Documentar la licencia y atribución de las fuentes.

**❌ Faltante**
- Guía para quien traduce (glosario y criterios de tono).
- Guía de contribución y de publicación paso a paso para alguien sin experiencia técnica.

---

## 17. Estado de los riesgos de la auditoría v0.94

| Riesgo | Estado hoy |
|---|---|
| **R1** Buscador con los 8 diccionarios | ✅ **Resuelto** (v0.95, confirmado en tu build) |
| **R2** Sin typecheck real ni navegador | 🟡 **Parcial**: typecheck, pruebas y build ✅ en v0.107; navegador sigue pendiente |
| **R3** Sincronización sin probar | 🟡 Sin cambios |
| **R4** Traducciones sin revisión nativa | 🟡 Sin cambios, y la superficie creció (1.736 claves) |
| **R5** Imágenes cruzadas | 🟡 Sin cambios (depende de que me pases nombres que salgan mal) |
| **R6** Datos del catálogo sin contrastar | 🟡 Sin cambios; ahora además los campos de armas |
| **R7** Límites SQL y de informes | 🟡 Sin cambios |
| **R8** Vulnerabilidades de dependencias | 🟡 Sin reevaluar: el aviso ahora incluye 2 críticas |
| **R9** Contraste de colores | 🟡 Sin cambios |

De la lista de pendientes de la v0.94: ✅ typecheck arreglado (v0.99.1), ✅ `drops.ts` y `part.ts` traducidos, ✅ las pantallas grandes traducidas; 🟡 siguen en inglés los avisos de `build.ts`, `sources.ts`, `vendor.ts`, `probe.ts`, `lore.ts`.

---

## 18. Errores y avisos conocidos (honestos)

1. **La prueba de daño no se ha contrastado con el juego**; todo es estimación y así se muestra.
2. **El modo manual de la prueba** puede activarse con armas cuyos datos no coincidan con lo que espero.
3. Un **Exilus sin marca de utilidad** en los datos genera un aviso, no un error.
4. **Chances ≤ 1 se leen como fracción**; una probabilidad crítica real de 1 % escrita como `1` se leería como 100 %. Es editable en el panel.
5. **Dos reglas** del wiki discrepan según la edad de la página (mal Aura/Stance: 25 % menos vs 20 % menos); se siguió la actual.
6. En el CHANGELOG, la v0.99.1 corrigió dos errores que mi primera entrega tenía (`menuTerms.test.ts` y un `import` sin usar).
7. El aviso de «archivo de 554 kB» de Vite existe desde antes de estos cambios.

---

## 19. Futuras actualizaciones (ideas)

**Prioridad alta** (valor claro y viable con lo que ya hay)
1. **Probador de builds, fase 3**: cuerpo a cuerpo; estados y daño continuo (corte, calor, toxina); mods condicionales con casillas ("con crítico", "con estado"); cabezazos y puntos débiles; mods de facción; guardar enemigos y niveles favoritos; comparar dos builds lado a lado; gráfico tiempo-para-matar contra nivel.
2. **Enviar a la IA el resultado de la prueba de daño** para que comente la build con números.
3. **Compartir builds**: enlace, texto y, más adelante, importar desde captura.
4. **Tabla de nivel base de enemigos** con fuente por fila (15–20 comunes primero).
5. **Integrar el Public Export** (armas, arcanos, Incarnon) con prueba de forma de datos, para reducir lo escrito a mano.
6. **Integración continua** (tipos, pruebas y build en cada cambio) y **pruebas de navegador** para los flujos clave.

**Prioridad media**
7. Revisión de traducciones con nativos: glosario de términos del juego por idioma y formulario de correcciones.
8. Nombres de objetos, mods y habilidades **como los localiza el juego**.
9. Seguimiento de **Prime Access / Vault**, Varzia y Baro con avisos.
10. **Notificaciones** cuando algo activo coincide con tus objetivos (fisura, alerta, evento).
11. **PWA**: instalable y con modo sin conexión para lo ya cargado.
12. Exportar / importar progreso; historial de cambios de tus metas.
13. Hueco de Riven y de Archon Shards; adaptadores de armas; Forma de huecos especiales.
14. Filtros de mods por polaridad, coste y calidad; comparador de mods.
15. Historial de precios y alertas de precio.

**Prioridad baja / exploratoria**
16. Pseudo-3D barato en las cartas (inclinación con el dedo, solo CSS) como alternativa al 3D descartado.
17. Optimizador automático de builds y "DPS promediado por suerte".
18. Progresión universal de equipo y Rango 40 (cuando haya fuente).
19. Adversarios, Circuito, cazas de Archon, Netracells, 1999.
20. Subir a **React Router 7** y actualizar dependencias; revisar la política CSP.
21. Modo de alto contraste y temas.
22. Panel "novedades" dentro de la app con el CHANGELOG traducido.
23. Más idiomas, si hay quien los revise.

**Decisiones tuyas pendientes**
- ¿Se traduce la prosa larga de datos (Helminth, Railjack, métodos, guías, lore)? Requiere revisión nativa para no difundir errores.
- ¿Se parte `imgindex` ahora o se mide primero?
- ¿Se prioriza la prueba de daño de melé antes que estados y daño continuo?

---

## 20. Plan de verificación recomendado (para ti)

1. `npm ci && npm run typecheck && npm test && npm run build` con la **v0.110** y pásame lo que falle.
2. En el navegador, cambiando de idioma: Inicio, Builds (cartas, huecos Aura/Stance/Exilus, panel de daño con un arma real), Enemigos (calculadora), Mods, Sindicatos, Parches, Helminth, Guías, Lore, Fuentes de datos.
3. En Builds, con un arma primaria y una build sencilla: ¿sale en modo manual? ¿los números tienen sentido? Compara una cifra con el juego y dime la diferencia.
4. Redesplegar `build-analysis`; analizar una build en español y en otro idioma.
5. Probar sincronización: dos navegadores, un cambio de cuenta y un cierre de sesión.
6. Comprobar que `npm audit` clasifica las 8 vulnerabilidades (producción o desarrollo).
7. Pasar por un lector de pantalla o solo con teclado: Builds y las cartas.
8. Enviarme los nombres de objetos con imagen equivocada (R5) y cualquier término del juego mal traducido.

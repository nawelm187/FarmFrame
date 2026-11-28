# FarmFrame v0.130: pruebas completas, de la A a la Z

Para hacer cuando tengas PC y el móvil a mano. Marca cada punto con **OK**, **falla** o **n/a** (no existe o no aplica). Si falla, anota el **número del punto** (por ejemplo, `E12`), haz una **captura** y, si puedes, la **consola** (F12 → Console). Con eso me basta para arreglarlo.

**Tiempo orientativo:** preparación 30 min, subida 30 min, pruebas del móvil 90 min, pruebas del PC 45 min. Mejor en dos o tres sesiones.

**Dispositivos:** móvil (pantalla angosta), PC con Chrome o Edge, y si puedes, un segundo navegador (Firefox) o un segundo móvil.

**Todo lo que se ve como «estimación» (daño) o «datos de la comunidad» es normal en una beta. Lo que no es normal: pantallas en blanco, textos cortados, errores rojos, botones que no hacen nada, números imposibles (NaN, undefined, infinito) o texto en otro idioma del elegido.**

---

## 0. Preparación en el PC

- [ ] **0.1** Node.js 22 instalado (`node -v` debe decir 22 o más).
- [ ] **0.2** Abre una terminal dentro de la carpeta `FarmFrame-main`.
- [ ] **0.3** `node tools/report.mjs` termina sin ningún `FAIL`. Guarda `reporte-farmframe.txt`.
- [ ] **0.4** `node tools/check-data.mjs` termina. Guarda `reporte-datos.txt`.
- [ ] **0.5** `npm run build` genera la carpeta `dist/` sin errores.
- [ ] **0.6** `npm audit` anota cuántas vulnerabilidades salen y de qué tipo (las 8 conocidas son de desarrollo; si hay nuevas, dímelo).

**Mándame:** `reporte-farmframe.txt` y `reporte-datos.txt` **antes** de seguir.

## 1. Subida

- [ ] **1.1** Subes el contenido de `FarmFrame-main` a GitHub (Add file → Upload files) incluyendo `public/icons`, `public/sw.js`, `public/manifest.webmanifest` y `public/og.png`.
- [ ] **1.2** Actions → **Deploy** termina en verde.
- [ ] **1.3** Abres https://nawelm187.github.io/FarmFrame/ con Ctrl+Shift+R: carga y se ve la etiqueta **BETA** arriba.
- [ ] **1.4** Variables de GitHub: `SUPABASE_URL`, `SUPABASE_KEY` creadas (y `COMMUNITY_URL` si tienes un canal). Tras crearlas, Run workflow del Deploy.

## 2. Supabase

- [ ] **2.1** SQL Editor: `supabase/schema.sql` se ejecuta con «Success» (con `pg_cron` activo en Extensions).
- [ ] **2.2** Edge Functions pegadas y desplegadas: `build-analysis`, `market`, `worldstate`.
- [ ] **2.3** «Verify JWT»: `worldstate` y `market` desactivada; `build-analysis` activada.
- [ ] **2.4** Abrir `https://TU-PROYECTO.supabase.co/functions/v1/worldstate` en el navegador muestra datos (JSON).
- [ ] **2.5** Secretos: `ANTHROPIC_API_KEY` (o los cuatro de otra IA) creados.
- [ ] **2.6** Authentication → URL Configuration: Site URL y Redirect URLs con la dirección de la web.
- [ ] **2.7** Tu usuario añadido a `admins` (instrucciones en `docs/SUPABASE_DESDE_CERO.md`).

## 3. Primera vista (móvil y PC)

- [ ] **3.1** La web abre en menos de unos pocos segundos y no queda en blanco.
- [ ] **3.2** Cuenta → Novedades muestra **v0.130** arriba y la sección «Beta: qué esperar».
- [ ] **3.3** La etiqueta **BETA** de la cabecera abre Novedades.
- [ ] **3.4** Consola del navegador (F12): ningún mensaje que diga «Content Security Policy» o «Refused to». Mira en Inicio, Mods, Builds y Fuentes de datos.
- [ ] **3.5** Recarga con la página ya cargada: no aparece pantalla de error.
- [ ] **3.6** Una dirección que no existe (por ejemplo, `/#/xyz`) muestra la página «no encontrada» con un camino de vuelta.

---

## A. Accesibilidad

- [ ] **A1** Con el teclado (Tab): en cada pantalla se ve dónde está el foco en botones, enlaces y campos.
- [ ] **A2** Tab desde arriba: hay un enlace para saltar al contenido, o el orden de foco es lógico.
- [ ] **A3** Los menús y hojas (selector de mods, buscador) se cierran con **Esc** y devuelven el foco.
- [ ] **A4** Con un lector de pantalla (TalkBack en Android o VoiceOver en iPhone), la pantalla de **Builds** se puede recorrer y los botones tienen nombre.
- [ ] **A5** Los botones importantes se pulsan bien con el dedo (no hace falta acertar con precisión).
- [ ] **A6** Con el sistema en «reducir movimiento»: las cartas de mods no se inclinan y la línea del gráfico aparece ya dibujada.
- [ ] **A7** Con el texto del sistema agrandado (accesibilidad del móvil): nada queda tapado ni se corta.
- [ ] **A8** Modo oscuro/claro del sistema: la web sigue legible.

## B. Alertas, fisuras e invasiones

- [ ] **B1** **Farm → Fisuras**: lista de fisuras con tipo, nodo y tiempo; filtros funcionan; el tiempo restante se actualiza.
- [ ] **B2** Escribir «fissures right now» o «fisuras ahora» en el buscador lleva a Fisuras.
- [ ] **B3** **Farm → Invasiones**: recompensas y progreso visibles.
- [ ] **B4** **Farm → Alertas**: muestra algo o dice que no hay; si pides permiso de avisos, no se rompe.
- [ ] **B5** Cada una de estas páginas dice de dónde salen los datos y qué antigüedad tienen.

## C. Catálogos (Explorar)

Para **Warframes, Armas, Mods, Compañeros, Archwings, Railjack, Reliquias, Partes, Enemigos, Recursos, Lore, Notas de parche, K-Drives, Guías, Helminth**:

- [ ] **C1** Cada página abre y muestra datos (no vacía, no «undefined»).
- [ ] **C2** El buscador/filtro de la página funciona y se puede vaciar.
- [ ] **C3** Abrir un elemento (por ejemplo, un Warframe y un arma) muestra su ficha completa.
- [ ] **C4** En una **parte** (por ejemplo, un plano de Ash Prime): «Where to farm» muestra reliquias, no una página vacía.
- [ ] **C5** **Mods:** 2 columnas de cartas en el móvil; filtros de polaridad y calidad; orden por coste.
- [ ] **C6** **Mods → Compare**: marca 3 mods y mira la tabla de comparación.
- [ ] **C7** **Reliquias:** buscar una reliquia y marcar las que tienes; la lista de qué sacar es coherente.
- [ ] **C8** **Enemigos:** abre uno; salen vida, escudo y armadura; si hay escalado por nivel, no da números absurdos.
- [ ] **C9** **Notas de parche** y **Lore** cargan sin cortar texto.

## D. Asistente (`Planear → Asistente`)

Pregúntale en ese orden:

- [ ] **D1** «where do I farm Ash Prime» → dice dónde, con fuente.
- [ ] **D2** «mods for rhino» → tarjeta con mods propios y generales por tipo.
- [ ] **D3** «mods for soma prime» y «mods para la braton» → tarjeta de **arma** con grupos (daño, crítico, estado, multidisparo…). **Dime si salen mods propios del arma y si los grupos tienen sentido.**
- [ ] **D4** «mods for zzz» → dice que no encuentra Warframe ni arma.
- [ ] **D5** «what do i need for ash prime» y luego «and where do i get it» → entiende la continuación.
- [ ] **D6** «fissures right now» → lleva a Fisuras.
- [ ] **D7** Una pregunta absurda → responde con educación que no lo sabe, sin inventar.
- [ ] **D8** **Borrar conversación** funciona.
- [ ] **D9** Todas las respuestas muestran de dónde salen los datos.

## E. Builds (el área más grande)

**Lista**
- [ ] **E1** Crear una build de Warframe, una de arma primaria, una secundaria y una melé.
- [ ] **E2** Renombrar, borrar y duplicar (si existe) funcionan; al recargar siguen ahí.

**Editor (con una build de Warframe)**
- [ ] **E3** Cabecera de capacidad; 8 huecos; huecos especiales (Aura, Exilus).
- [ ] **E4** Tocar un hueco vacío abre la hoja de mods; elegir un mod lo coloca.
- [ ] **E5** Rango −/+, polaridad, Owned, Remove funcionan.
- [ ] **E6** **Auto polarize** y **Reset polarities** funcionan.
- [ ] **E7** Poner una polaridad en el Aura: el contador de Forma solo sube si no es la nativa.
- [ ] **E8** Avisos (mod repetido, rango pasado, capacidad excedida) salen en tu idioma (cambia a español y mira).
- [ ] **E9** Estadísticas: los totales cambian al cambiar mods; «Explain» muestra de dónde sale cada número.
- [ ] **E10** «Requisitos»: lista de mods que te faltan, Forma y reactor/catalizador; se puede **enviar al Roadmap**.

**Compartir**
- [ ] **E11** **Copiar código de build** y pegarlo en «Importar un código» de la lista: crea una copia igual.
- [ ] **E12** **Copiar enlace para compartir**: abrir el enlace en otra pestaña o móvil muestra Builds con el código listo; **no** se añade nada hasta pulsar Importar.
- [ ] **E13** **Copiar build como texto**: pegar en Notas o Discord: título en negrita, capacidad, mods numerados con rango.
- [ ] **E14** **Guardar como imagen**: aparece la tarjeta; **Descargar imagen** funciona; en el móvil, mantener pulsada la imagen la guarda; **Compartir imagen** (si aparece) abre el menú del móvil.
- [ ] **E15** Imagen con una build llena (8 mods + aura + exilus + arcanos) y con un nombre muy largo: ningún texto se sale ni se corta mal.
- [ ] **E16** Imagen en español, alemán, ruso, chino y japonés: no salen cuadritos y se lee bien.

**Armas: prueba de daño**
- [ ] **E17** En una build de **arma primaria**: baja a «Prueba de daño»; elige un enemigo y un nivel; salen daño por disparo, DPS, tiempo para matar, disparos, recargas.
- [ ] **E18** Cambia el nivel del enemigo: el tiempo para matar sube (nunca baja) y no sale NaN.
- [ ] **E19** **Gráfico de tiempo para matar por nivel**: se ve, se dibuja al aparecer, «Ver los números» muestra la tabla, cambiar «Gráfico hasta el nivel» lo actualiza.
- [ ] **E20** Datos del arma: si faltan, te deja escribirlos a mano; si vienen, coinciden razonablemente con lo que ves en el juego. **Dime qué arma y qué diferencia.**
- [ ] **E21** **Enemigos guardados**: guarda uno con nombre, recarga la página, aparece; al pulsarlo carga enemigo y niveles; borrar funciona; con 12 guardados avisa que está lleno.
- [ ] **E22** **Mods de facción**: pon un «Bane of Grineer» (o similar) y prueba contra un enemigo Grineer: dice «1 de 1 se aplican» y sube el daño ~30 %. Contra un enemigo de otra facción: «0 de 1» y no cambia.
- [ ] **E23** En el juego, el texto de ese mod sale como «x1,3» o como «+30 %». **Dime cuál.**
- [ ] **E24** **Melé**: build de arma melé con 2 o 3 mods: la prueba muestra «Daño medio por golpe» y «Golpes para matar», sin recargas. **Dime si los datos del arma salen solos o te pide escribirlos.**
- [ ] **E25** Los avisos de «lo que no incluye» se leen y son ciertos (combos, estados, cabezazos…).

**Riven personalizado**
- [ ] **E26** «Tu Riven»: Añadir; escribe nombre, coste a rango máximo, polaridad y 2 o 3 líneas (por ejemplo, Prob. crítica 90, Recarga −30).
- [ ] **E27** Elige tu Riven en un hueco desde la lista de mods: sube la capacidad usada, aparece en estadísticas y en la prueba de daño.
- [ ] **E28** Compara con tu Riven real en el juego: ¿la capacidad coincide? **Dime la diferencia.**
- [ ] **E29** El Riven **no** aparece en «Mods que te faltan» ni como algo que farmear.
- [ ] **E30** Copia el enlace de la build y ábrelo en otra pestaña: el Riven viaja con la build.
- [ ] **E31** Quitar el Riven vacía el hueco donde estaba.

**Deshacer y duplicar**
- [ ] **E31b** En el editor de una build, cambia un mod o un rango y pulsa **Deshacer**: vuelve al estado anterior; **Rehacer** lo recupera. Con teclado (PC): **Ctrl+Z** y **Ctrl+Shift+Z** (o Ctrl+Y) cuando no estás escribiendo en un campo.
- [ ] **E31c** Escribir un nombre largo cuenta como **un solo paso** de deshacer (no una letra por paso).
- [ ] **E31d** Al recargar la página, el último estado se conserva (deshacer/rehacer también se guardan).
- [ ] **E31e** En la lista de builds, **Duplicar** crea «Copia de …» al final y no cambia la original.

**Comparar builds**
- [ ] **E32** Con dos armas: «Comparar dos builds» muestra tabla con el mejor valor resaltado y gráfico de dos líneas.
- [ ] **E33** Con dos builds de Warframe: compara capacidad, Forma y estadísticas.
- [ ] **E34** Con una sola build: dice que necesitas al menos dos.

**IA (necesita sesión iniciada)**
- [ ] **E35** Con la prueba de daño hecha, pulsa **Analizar**: aparece el aviso «También se envía el resultado de la prueba de daño» y la respuesta comenta los números **como estimación**.
- [ ] **E36** Sin sesión iniciada: pide iniciar sesión, no da error raro.
- [ ] **E37** Al llegar al límite diario: mensaje claro, no un error técnico.
- [ ] **E38** La respuesta está en tu idioma (prueba español y uno de chino, japonés o ruso).

## F. Baro, Varzia y rotaciones

- [ ] **F1** **Farm → Rotaciones** muestra a Baro (si está) con ubicación, cuándo se va y su inventario con precios; si no está, dice cuándo llega.
- [ ] **F2** Los artículos que necesitas salen marcados.
- [ ] **F3** **Guardar como imagen** (Baro): tarjeta con ubicación, fecha y artículos (máx. 16 + «+N más»).
- [ ] **F4** Varzia y demás vendedores cargan.

## G. Buscador global

- [ ] **G1** Ctrl+K (PC) o la barra de arriba (móvil) abre el buscador.
- [ ] **G2** Buscar «ash prime», «relic», «baro», «mastery»: salen resultados útiles.
- [ ] **G3** Si una tarjeta responde, **no** aparece «Sin resultados» debajo.
- [ ] **G4** Preguntas tipo «where do I farm X» muestran respuesta con fuente.

## H. Cuentas y Supabase

- [ ] **H1** **Perfil**: crear una cuenta de prueba (correo) y entrar; el enlace del correo te devuelve a la web.
- [ ] **H2** **Sincronización:** marcar un favorito o una build en el móvil; abrir la web con la misma cuenta en el PC: aparece. Cambiar algo en el PC: llega al móvil.
- [ ] **H3** **Cerrar sesión** funciona y los datos locales siguen.
- [ ] **H4** **Exportar mis datos** descarga un archivo; **importar** lo vuelve a cargar.
- [ ] **H5** **Programar borrado (30 días):** cierra la sesión; al volver a entrar sale el aviso con «Restaurar mi cuenta»; restaurar devuelve la sincronización.
- [ ] **H6** **Borrar ya, para siempre** (con otra cuenta de prueba): al intentar entrar dice que no existe.
- [ ] **H7** **/admin** con tu cuenta: «En línea ahora» (al menos 1), cuentas e historial. Con otra cuenta: dice que no eres administrador.
- [ ] **H8** Si algo da error, anota el **número** (401, 403, 429…) y la pantalla (`docs/ERRORES.md`).

## I. Idiomas (9)

Prueba cada uno: **inglés, español, portugués, francés, alemán, italiano, ruso, chino, japonés**.

- [ ] **I1** La barra de idiomas está en una sola fila y se puede tocar bien.
- [ ] **I2** Al cambiar, **todo** el texto de la pantalla cambia (menús, botones, avisos, tarjetas). Anota lo que se queda en inglés.
- [ ] **I3** Números y horas siguen el idioma: 6.000 / 6 000 / 6,000 según el idioma, reloj de 24 h. Mira **Maestría**, **Sindicatos**, **Baro** y la **prueba de daño**.
- [ ] **I4** Ningún texto se sale de su caja en alemán, ruso o japonés (los más largos).
- [ ] **I5** El idioma elegido se mantiene al recargar.
- [ ] **I6** Textos que **sí** siguen en inglés a propósito: notas técnicas de «Fuentes de datos». Todo lo demás debería estar traducido.
- [ ] **I7** Si ves una frase mal traducida, anota el idioma y la frase exacta (necesito revisión nativa).

## J. Inicio

- [ ] **J1** Inicio muestra ciclos del mundo (día/noche), Baro y accesos; el selector de intención («¿qué quieres hacer?») funciona.
- [ ] **J2** Los accesos llevan a la página correcta.
- [ ] **J3** Los tiempos de los ciclos avanzan sin recargar.

## K. Maestría, metas y seguimiento (Planear)

- [ ] **K1** **Maestría:** marcar elementos como completados; los puntos y el nivel se recalculan; miles con formato del idioma.
- [ ] **K2** **Seguimiento:** favoritos con el botón de la derecha; se mantienen al recargar.
- [ ] **K3** **Roadmap / metas:** añadir una meta, ver progreso, eliminarla.
- [ ] **K4** Enviar «mods que faltan» de una build al Roadmap funciona (E10).

## L. Granja (Farm)

- [ ] **L1** **Farm Plan** muestra un plan coherente con tus metas.
- [ ] **L2** **Métodos de farmeo:** abre uno; pasos y fuente.
- [ ] **L3** **Sindicatos:** rangos, puntos y recompensas con números bien formateados.
- [ ] **L4** **Buscador de recursos:** busca un recurso y dice dónde conseguirlo.
- [ ] **L5** **Planner:** semanales (Archon Hunt, Camino de Acero, Nightwave…) cargan.
- [ ] **L6** **/farm/<objeto>** (por ejemplo, desde una parte) abre sin error.

## M. Modo sin conexión y app instalada (PWA)

- [ ] **M1** En Chrome Android aparece arriba «Instala FarmFrame como app» **o** puedes instalarla desde el menú ⋮ → Instalar aplicación. (iPhone: Compartir → Añadir a pantalla de inicio.)
- [ ] **M2** Instalada, abre desde el icono (la «F»), a pantalla completa.
- [ ] **M3** Si cierras el aviso con la ✕, no vuelve a salir solo.
- [ ] **M4** Abre la app **dos veces** con internet (al instalarse guarda la portada y sus archivos principales) y navega por 3 o 4 páginas. Activa el **modo avión** y reabre la app: la portada y esas páginas funcionan y aparece el aviso «Estás sin conexión».
- [ ] **M4b** Mantén pulsado el icono de la app instalada (Android): salen **atajos** (Builds, Baro, Asistente, Fisuras) y cada uno abre su página.
- [ ] **M4c** Tras subir una versión nueva, con la app abierta: aparece «Hay una versión nueva» con el botón **Recargar**. Pulsarlo carga la versión nueva.
- [ ] **M5** Una página que **nunca** abriste puede fallar sin conexión: es lo esperado, pero no debe romper la app entera.
- [ ] **M6** Con internet otra vez, el aviso desaparece solo.
- [ ] **M7** Tras subir una versión nueva, la app instalada se actualiza (ciérrala y ábrela dos veces).
- [ ] **M8** Si queda pegada la versión vieja: F12 → Application → Service Workers → Unregister + Clear site data, y recarga.

## N. Novedades y beta

- [ ] **N1** Cuenta → Novedades: versiones con sus líneas en tu idioma; lo nuevo marcado «Nuevo».
- [ ] **N2** «Beta: qué esperar» se lee bien y el enlace de comunidad (si lo configuraste) abre su canal en pestaña nueva.
- [ ] **N3** Fuentes de datos → **Check all now**: Supabase, fisuras y market en **OK**.

## O. Cartas de mods

- [ ] **O1** En Explorar → Mods, al pasar el ratón (PC) o arrastrar el dedo (móvil) sobre una carta, se inclina un poco con un brillo.
- [ ] **O2** **La pantalla sigue desplazándose** normalmente en el móvil al arrastrar sobre las cartas.
- [ ] **O3** Las cartas pequeñas del editor de builds **no** se inclinan y se pulsan bien.
- [ ] **O4** **Marcos originales** (ya incluidos): en Explorar → Mods, las cartas Common, Uncommon, Rare, Amalgam, Archon, Riven, Primed, Galvanized, Umbral y Peculiar llevan su marco; el arte se ve dentro, el nombre y el texto se leen y el coste y la polaridad quedan arriba a la derecha.
- [ ] **O5** La etiqueta de abajo («Warframe · Rare»…) queda **dentro** de la placa del nombre, no tapada. Mira cartas grandes (detalle de un mod) y pequeñas (editor de builds).
- [ ] **O6** Un mod **Legendary** (por ejemplo, un Aura legendario o un Primed) lleva el marco plateado con luz celeste (el de `primed.webp`); según la wiki es el marco de los Legendary. Dime si algún Legendary del juego se ve distinto.
- [ ] **O7** La página de Mods sigue siendo fluida al desplazarse y no tarda mucho en abrir (hay 10 imágenes nuevas, ~870 KB en total).
- [ ] **O8** En el editor de builds, las casillas con marco se ven bien y no se pegan unas a otras.
- [ ] **O9** Con «reducir movimiento» activado las cartas no se inclinan pero siguen con su marco.

## P. Vista previa del enlace

- [ ] **P1** Pega `https://nawelm187.github.io/FarmFrame/` en un chat nuevo de Discord/WhatsApp/Telegram: sale una tarjeta con el logo (puede tardar; esas apps guardan la vista previa; prueba añadiendo `?v=2`).

## Q. Rendimiento

- [ ] **Q1** Chrome en el PC → F12 → **Lighthouse** → móvil → Performance/Accessibility/Best Practices/SEO. Apunta las cuatro notas de **Inicio** y de **Builds**.
- [ ] **Q2** La web es usable en un móvil modesto (no se traba al desplazarse por Mods).
- [ ] **Q3** Con datos móviles, la primera carga no es exagerada (apunta cuánto tardó).

## R. Responsive

- [ ] **R1** Móvil vertical y horizontal: nada se sale de la pantalla ni hay barra lateral horizontal.
- [ ] **R2** PC ancho: menú lateral, contenido centrado, gráficos y tablas bien.
- [ ] **R3** Móvil muy pequeño (320 px de ancho si tienes uno): todo se ve.

## S. Seguridad

- [ ] **S1** `node tools/security-smoke.mjs https://TU-PROYECTO.supabase.co TU_CLAVE_PUBLICA` termina con «All checks passed». Usa la clave **publishable**, **nunca** la secreta. Guarda `reporte-seguridad.txt`. (Puedes borrar luego la fila de prueba `security-smoke` en `data_reports`.)
- [ ] **S2** Ajustes del panel de Supabase de `docs/SEGURIDAD.md` («Lo que solo se puede hacer en el panel») hechos.
- [ ] **S3** En el repositorio de GitHub no hay claves secretas visibles (solo la `publishable`).
- [ ] **S3b** Supabase → Authentication: contraseña mínima **12**, confirmación de correo activada y **sin** CAPTCHA (la web aún no envía el token y el registro fallaría). GitHub → Settings → Code security: **Secret scanning**, **Push protection** y **Dependabot alerts** activados. (Ver `REVISION_ASVS_v0_130.md`.)
- [ ] **S4** Las advertencias de la consola no mencionan claves ni datos personales.

## T0. Pruebas automáticas de navegador (opcional, con PC)

- [ ] **T0.1** Mira en GitHub → **Actions → E2E (browser flows)**: debe salir verde (19 flujos). Si sale rojo, descarga el artefacto `e2e-screenshots` y mándamelo. No bloquea el despliegue.
- [ ] **T0.2** En local: `npm run build`, `npx vite preview --port 4173` (en otra terminal), `npm i --no-save playwright`, `npx playwright install chromium` y `npm run e2e`. Debe terminar con «19 of 19 flows passed».

## T. Informar de errores

- [ ] **T1b** Si alguna vez ves la pantalla «Algo ha fallado por nuestra parte», debajo hay **Enviar este error**: pulsarlo dice «Enviado» (envía solo la página y el mensaje). Cuéntame cuándo te pasó y qué hacías.
- [ ] **T1** El botón **«Informar de un problema»** del pie abre su formulario; enviar uno de prueba funciona y no rompe la página.
- [ ] **T2** Las páginas de datos tienen el aviso de «no oficial» y no usan logos del juego.

## U. Usos raros (a ver si se rompe)

- [ ] **U1** Escribir emojis, comillas o texto muy largo en el nombre de una build y en el buscador.
- [ ] **U2** Importar un código de build inventado («FF1.abc»): da un error claro y no se añade nada.
- [ ] **U3** Atrás/adelante del navegador en Builds, Comparar y Novedades: se comporta bien.
- [ ] **U4** Abrir la misma cuenta en dos pestañas y cambiar algo en las dos: no pierde datos.
- [ ] **U5** Borrar los datos del sitio (Clear site data) y reabrir: todo empieza limpio sin errores.

## V. Versión y datos

- [ ] **V1** Cada página de datos dice **de dónde** sale y **qué antigüedad** tiene.
- [ ] **V2** Un dato que no se conoce dice «desconocido» o equivalente, no un número inventado.
- [ ] **V3** Los precios de market/Baro tienen formato correcto de dinero y de miles.

## W. Web de la IA (cuando elijas proveedor)

- [ ] **W1** Con la IA elegida (Anthropic u otra) y los secretos puestos, **Analizar** responde (E35).
- [ ] **W2** Probar el análisis en los 9 idiomas: formato de títulos correcto y texto natural.
- [ ] **W3** El límite diario por persona y total se respeta (prueba con `AI_DAILY_GLOBAL` bajo).
- [ ] **W4** Anota cuánto cuesta realmente un análisis (el panel del proveedor); así afinamos la estimación de la guía.

## Z. Cierre

- [ ] **Z1** Pasaste todos los puntos o anotaste cuáles faltan.
- [ ] **Z2** Me mandas:
  1. `reporte-farmframe.txt`, `reporte-datos.txt`, `reporte-seguridad.txt`.
  2. La lista de puntos con **falla** y su captura.
  3. Las respuestas a las preguntas de **E20, E23, E24, E28** (datos reales de armas, mods de facción, melé, Riven) y de **D3** (mods por arma).
  4. Frases mal traducidas (I7) y las notas de Lighthouse (Q1).
  5. Si te sirve, un video corto de pantalla de lo que se vea raro.
- [ ] **Z3** Cuando todo esté OK, decidimos: IA definitiva, canal de comunidad, `.rar` de marcos, tabla de nivel base de enemigos y publicar la beta a poca gente.

---

### Resumen para copiar y rellenar

```
Dispositivo / navegador:
Fecha:
Secciones hechas: 0 1 2 3 A B C D E F G H I J K L M N O P Q R S T U V W Z
OK: __   falla: __   n/a: __
Fallas (punto: qué pasó):
-
-
Respuestas a preguntas (D3, E20, E23, E24, E28):
-
```

# Guía para principiantes: subir la v0.130 y probarla

Pensada para hacerla de arriba abajo, sin saber programar. Cada paso dice **qué hacer** y **qué debes ver**. Si algo no coincide, anota el número del paso, haz una captura y mándamela.

> **Lista completa de pruebas:** `PRUEBAS_COMPLETAS_v0_130.md` (todas las áreas, de la A a la Z, con casillas). Esta guía explica **cómo subir** y las pruebas nuevas de la v0.130; la otra lista es para **no dejarse nada**.

> **¿Supabase se te atraganta?** Usa `SUPABASE_PASO_A_PASO_MOVIL.md`: está pensado para hacerlo todo desde el móvil, con los 4 archivos de texto de la carpeta `supabase_copiar` listos para copiar y pegar.

## 0. Qué va a dónde (lo más importante)

| Qué | A dónde va | Cuándo |
|---|---|---|
| La web (todo el contenido del zip) | **GitHub** (se publica sola en GitHub Pages) | Siempre |
| `supabase/schema.sql` | **Supabase → SQL Editor** | Una vez si aún no lo ejecutaste desde la v0.129 (repetirlo no rompe nada) |
| `supabase/functions/build-analysis/index.ts` | **Supabase → Edge Functions** | **Esta vez sí**: cambió en la v0.129 y en la v0.130 |
| `supabase/functions/market` y `worldstate` | **Supabase → Edge Functions** | Solo si nunca las volviste a pegar después de la v0.123. Si dudas, hazlo: es inofensivo |
| Claves y secretos | Supabase (secretos) y GitHub (variables) | Ver los pasos 3 y 4. Para usar una IA gratuita, la sección 8 |

Supabase **no** recibe la web. Solo la base de datos, las 3 funciones y los secretos.

## 1. Probar en tu PC antes de subir (10 minutos)

Necesitas **Node.js 22** instalado (https://nodejs.org, versión LTS). Descomprime el zip y abre una terminal **dentro** de la carpeta `FarmFrame-main` (en Windows: abre la carpeta, escribe `cmd` en la barra de direcciones y pulsa Enter).

1. Escribe `node tools/report.mjs` y Enter. Tarda unos minutos (instala, revisa tipos, corre pruebas y compila). Debes ver líneas `OK` y al final **ningún `FAIL`**. Crea el archivo **reporte-farmframe.txt**.
2. Escribe `node tools/check-data.mjs`. Crea **reporte-datos.txt**.
3. **Mándame los dos archivos.** Si hay un `FAIL`, no subas nada todavía.

## 2. Subir la web a GitHub

1. Abre tu repositorio FarmFrame en github.com.
2. Botón **Add file → Upload files**.
3. Abre la carpeta `FarmFrame-main` en tu PC, **selecciona todo su contenido** (no el zip, no la carpeta de fuera) y arrástralo a la página. Incluye las carpetas nuevas `public/icons`, `src`, `docs`, `scripts` y `tools`. No hace falta tocar `.github` (no cambió).
4. Abajo, en **Commit changes**, escribe `v0.130` y pulsa el botón verde.
5. Pestaña **Actions**: verás **Deploy** en amarillo (trabajando). Espera 2 a 4 minutos hasta que se ponga **verde** ✔. Si sale rojo ✖, ábrelo, haz captura del error y mándamela.
6. Abre https://nawelm187.github.io/FarmFrame/ y recarga con **Ctrl+Shift+R** (en el móvil: cierra la pestaña y vuelve a abrirla).

> Con git en vez de la web: `git add .`, `git commit -m "v0.130"`, `git push`.

**Variables de GitHub** (una sola vez; si ya las creaste, sáltalo): repositorio → **Settings → Secrets and variables → Actions → pestaña Variables → New repository variable**. Crea `SUPABASE_URL` (la Project URL de Supabase, `https://xxxx.supabase.co`) y `SUPABASE_KEY` (la clave **publishable**, empieza por `sb_publishable_`). Después, **Actions → Deploy → Run workflow**.

## 3. Supabase paso a paso

Entra en https://supabase.com/dashboard y abre tu proyecto.

### 3.1 La base de datos (schema.sql)
1. Menú izquierdo → **SQL Editor** → **New query**.
2. Abre `supabase/schema.sql` con el Bloc de notas, **copia todo**, pégalo y pulsa **Run**.
3. Debes ver «Success». Si sale un error rojo, haz captura. Ejecutarlo de nuevo es seguro.
4. Solo la primera vez: en **Database → Extensions** activa **pg_cron** antes de ejecutarlo (la purga nocturna lo necesita).

### 3.2 Las funciones (Edge Functions)
Para **cada** función de la tabla del paso 0:
1. Menú izquierdo → **Edge Functions** → pulsa el nombre de la función (o **Deploy a new function → Via Editor** si no existe; el nombre debe ser exacto: `build-analysis`, `market`, `worldstate`).
2. Borra el código que haya y pega **todo** el contenido de su `index.ts`.
3. Pulsa **Deploy** y espera el aviso de éxito.
4. Revisa la opción **Verify JWT / Enforce JWT verification**:
   - `worldstate` y `market`: **desactivada**.
   - `build-analysis`: **activada**. Si una persona con sesión recibe «401 Invalid JWT», desactívala: la función ya comprueba la sesión por su cuenta.
5. Prueba `worldstate`: abre `https://TU-PROYECTO.supabase.co/functions/v1/worldstate` en el navegador. Debe mostrar fisuras en texto (JSON).

### 3.3 Los secretos
Edge Functions → **Secrets** (o Project Settings → Edge Functions):
- `ANTHROPIC_API_KEY`: tu clave de Anthropic (la IA del análisis). Si ya existe, no la toques. **Nunca** la pegues en GitHub ni en mensajes.
- `ALLOWED_ORIGINS`: solo si usas un dominio propio (no `nawelm187.github.io`).
- Las claves de Supabase (`SUPABASE_URL`, `SUPABASE_SECRET_KEYS`…) las pone Supabase por su cuenta: no las crees tú.

### 3.4 Inicio de sesión
**Authentication → URL Configuration**: Site URL = `https://nawelm187.github.io/FarmFrame/`; en Redirect URLs añade `https://nawelm187.github.io/FarmFrame/**`. Sin esto, el enlace del correo no te devuelve a la web.

## 4. Pruebas en el móvil (en este orden)

Para cada una, dime **OK** o **falla** (con captura si falla).

**A. Lo básico**
1. La web abre y **Cuenta → Novedades** muestra «v0.130» arriba.
2. **Fuentes de datos → Check all now**: Supabase, fisuras y market en **OK**.

**B. Asistente (`/assistant`)**
3. «mods for rhino» → tarjeta con mods propios y generales.
4. «mods for soma prime» y «mods para la braton» → tarjeta de **arma** con grupos (daño, crítico, estado…). **Esta es la prueba clave con datos reales**: dime si salen mods propios del arma y si los grupos tienen sentido.
5. «mods for zzz» → dice que no encuentra ningún Warframe ni arma.
6. «what do i need for ash prime» y luego «and where do i get it» → responde sobre Ash Prime.
7. «fissures right now» → te lleva a Fisuras.

**C. Builds**
8. **Plan → Builds**: crea una build de arma primaria (Soma Prime), pon 3 o 4 mods.
9. Baja a **Prueba de daño**: elige un enemigo y un nivel. Debe salir el resultado y debajo el **gráfico de tiempo para matar**. Abre «Ver los números».
9 bis. En esa misma prueba de daño abre **Enemigos guardados**, escribe un nombre y pulsa **Guardar enemigo actual**. Recarga la página: debe seguir en la lista y, al pulsar su nombre, cargar el enemigo y los niveles. (Se guardan solo en ese dispositivo.)
9 bis bis. **Mods de facción:** en una build de arma pon un mod «Bane of …» (por ejemplo contra Grineer). En la prueba de daño elige un enemigo **Grineer**: debe decir «1 de 1 se aplican» y subir el daño por golpe unos 30 %. Con un enemigo **Corpus** debe decir «0 de 1» y no cambiar el daño. Dime si el texto del mod en el juego sale como «x1,3» o como «+30 %» (la prueba entiende los dos).
9 ter. **Cuerpo a cuerpo:** crea una build de arma melé (por ejemplo, una espada) con 2 o 3 mods y baja a la prueba de daño. Debe mostrar «Daño medio por golpe» y «Golpes para matar», sin recargas. Dime si los datos del arma salen solos o si te pide escribirlos (eso me dice cómo vienen los datos reales).
9 quater. **Tu Riven:** en una build de arma abre **Tu Riven**, pulsa **Añadir mi Riven**, escribe nombre, coste en rango máximo, polaridad y 2 o 3 líneas (por ejemplo, Probabilidad crítica 90 y Velocidad de recarga -30). Luego abre un hueco, busca tu Riven en la lista de mods y colócalo. Debe subir el «Coste» de capacidad y aparecer en las estadísticas y en la prueba de daño. Compara con lo que ves en el juego y dime si coincide la capacidad. Cópialo con **Copiar enlace** y ábrelo en otra pestaña: el Riven debe viajar con la build.
10. Crea una segunda build de arma y pulsa **Comparar dos builds**: tabla con el mejor valor resaltado y un gráfico con dos líneas.
11. En una build, pulsa **Copiar build como texto**, abre las Notas o Discord y pega: debe verse el título, capacidad, mods numerados y «Hecho con FarmFrame».
11 bis. En una build, pulsa **Copiar enlace para compartir**, ábrelo en otra pestaña o en otro móvil: debe abrirse **Builds** con el código listo para importar (pulsas **Importar** tú; nunca se añade sola).
11 ter. **Imagen de la build:** pulsa **Guardar como imagen**: debe aparecer una tarjeta con el título, la capacidad y los mods con su rango. Prueba **Descargar imagen** (o mantén pulsada la imagen en el móvil) y **Compartir imagen** si tu móvil lo ofrece. Pruébalo con una build llena y con una de nombre largo; dime si algún texto se corta o sale con cuadritos (más probable en chino, japonés o ruso).
11 quater. **Imagen de Baro:** en **Plan → Rotaciones**, cuando Baro esté en el relé, pulsa **Guardar como imagen** debajo de su inventario. Debe salir su ubicación, cuándo se va y los artículos (los que necesitas, en celeste).
11 quinquies. **Movimiento:** en la prueba de daño, la línea del gráfico se dibuja al aparecer. Si pones el móvil en «reducir movimiento», debe aparecer ya dibujada. En la cabecera ves la etiqueta **BETA**: al pulsarla abre Novedades con la sección «Beta: qué esperar».
12. **IA** (necesita sesión iniciada): en la build de arma, con la prueba de daño hecha, pulsa **Analizar**. Debe aparecer el aviso «También se envía el resultado de la prueba de daño» y la respuesta debe comentar tiempos o daño **como estimación**. Si da error, hazle captura (mira el paso 5 de Problemas).

**D. Idioma y números**
13. Cambia a español y a alemán: en **Maestría** y **Sindicatos** los miles deben escribirse a la manera del idioma (6.000 / 6 000 / 6,000) y las horas con su formato.

**E. Cartas y app**
14. **Explorar → Mods**: toca y arrastra el dedo sobre una carta; debe inclinarse un poco con un brillo, y **la pantalla debe seguir desplazándose** hacia arriba y abajo con normalidad.
15. **Instalar**: en Chrome (Android) debe aparecer arriba «Instala FarmFrame como app» con botón **Instalar**, o menú ⋮ → **Instalar aplicación**. Instálala y ábrela desde el icono (debe verse el icono con la «F»).
16. **Sin conexión**: abre algunas páginas con internet, activa el **modo avión**, abre la app: las páginas que ya abriste funcionan y arriba sale el aviso «Estás sin conexión». Las que nunca abriste pueden fallar: es lo esperado.

**F. Pendientes de la v0.129**
17. **Guías**: la pestaña «Build a Necramech» te lleva a su sección (antes saltaba a otra).
18. Buscador (Ctrl+K o la barra de arriba): si una tarjeta responde, **no** debe poner «Sin resultados» debajo.
19. En el PC, con teclado solo (Tab): se ve dónde está el foco en todos los botones.

**G. Seguridad (PC, opcional pero recomendado)**
20. `node tools/security-smoke.mjs https://TU-PROYECTO.supabase.co TU_CLAVE_PUBLICA` → crea **reporte-seguridad.txt**; debe decir «All checks passed». Usa la clave **publishable**, nunca la secreta. Puedes borrar luego la fila de prueba (categoría `security-smoke`) en **Table Editor → data_reports**.

## 5. Problemas típicos

1. **Veo la versión vieja:** Ctrl+Shift+R; en el móvil, cierra la pestaña o la app instalada y ábrela de nuevo (dos veces). Si sigue: en Chrome del PC, F12 → **Application → Service Workers → Unregister**, y **Storage → Clear site data**.
2. **Actions en rojo:** abre el paso que falló, copia las últimas líneas y mándamelas. No subas más cambios encima.
3. **«Invalid JWT» o 401 en el análisis con IA:** desactiva «Verify JWT» de `build-analysis` y vuelve a probar con la sesión iniciada.
4. **El análisis con IA dice que no hay clave o falla:** revisa que el secreto `ANTHROPIC_API_KEY` existe (3.3) y que tienes saldo/límite en Anthropic.
5. **«Límite diario»:** la IA tiene cuota diaria por persona; es normal, vuelve mañana.
6. **El botón Instalar no aparece:** solo sale en https, con Chrome/Edge, y una vez cada cierto tiempo; si lo cerraste con la ✕, no vuelve (usa el menú ⋮ del navegador). En iPhone: Compartir → **Añadir a pantalla de inicio**.
7. **Las armas no salen en «mods for …»:** dime el nombre exacto que escribiste con una captura; puede ser un nombre de compatibilidad que no previne.

## 6. Qué no pude comprobar yo

El service worker en https real (instalar, recargar sin internet, actualizar), la inclinación con un dedo real, la respuesta de la IA con el dato nuevo y las armas con datos reales de la comunidad. Por eso esta guía las pone como pruebas.

## 7. Poner los marcos originales de los mods (opcional)

El proyecto ya está preparado desde la v0.127: no hace falta tocar código, solo dejar imágenes en una carpeta.

1. Prepara las imágenes de los marcos. Cada una debe ser un **PNG con el centro transparente** (el arte del mod se ve a través). Mejor si las esquinas son iguales en todas.
2. Ponles nombre por calidad, en minúsculas: `common.png`, `uncommon.png`, `rare.png`, `legendary.png`, `amalgam.png`, `archon.png`, `riven.png`, `primed.png` (para los Primed) y `default.png` (respaldo para cualquier calidad sin imagen propia). Puedes empezar con **una sola** (por ejemplo `rare.png`): las demás siguen con el marco dibujado.
3. Copia los archivos a la carpeta `src/assets/modframes/` del proyecto (en GitHub: entra en esa carpeta → **Add file → Upload files**).
4. Si el marco sale deformado, crea en esa carpeta un archivo `config.json` con `{ "mode": "slice", "slice": 48, "width": 14 }` y ajusta `slice` (píxeles de la esquina de tu imagen) y `width` (grosor en pantalla). Está explicado en `src/assets/modframes/LEEME.md`.
5. Sube, espera el Deploy en verde y mira **Explorar → Mods** en el móvil.

**Sobre los derechos:** la política de contenido de Digital Extremes permite usar sus imágenes en creaciones de fans **sin fines comerciales** y **sin sus logotipos**, y obliga a mantener el aviso de que la web no es oficial. Eso significa: nada de cobrar por acceso ni por funciones, y mantener el aviso de FarmFrame. Cómo has obtenido las imágenes también cuenta: lo que dicen sus Términos de Uso no está verificado aquí. Si tienes dudas, pregúntales por su formulario de contacto antes de publicar.

## 8 bis. Cuánto cuesta cada análisis (para comparar proveedores)

Cada análisis envía unos **2.000 a 3.000 tokens de entrada** (las instrucciones de la función y los datos de la build) y pide **como máximo 800 de salida**. Con los límites por defecto (10 por persona y 200 al día en total), el peor día serían unos **200 análisis**, es decir, del orden de **600.000 tokens de entrada y 160.000 de salida**. Multiplica esas cifras por el precio por millón de tokens de entrada y de salida que publique cada proveedor y tendrás el gasto máximo diario. Si prefieres un techo más bajo, baja `AI_DAILY_GLOBAL`. Son estimaciones mías, no mediciones: las afinaremos cuando haya uso real.

## 8. Usar una IA gratuita en vez de Anthropic (opcional, v0.130)

La IA del análisis de builds es lo único que cuesta dinero. El **asistente** de la web (preguntas sobre mods, farmeo, etc.) ya es gratis: funciona en tu dispositivo con los datos de la propia web.

La función `build-analysis` ahora acepta cualquier proveedor «compatible con OpenAI», y varios tienen plan gratuito (Groq, Google Gemini, OpenRouter, Cerebras, Mistral…). Los límites y los modelos cambian a menudo, así que **mira siempre la página del proveedor** y no te fíes de números de terceros. Pasos con Groq como ejemplo (el más fácil de empezar, sin tarjeta según su ayuda):

1. Crea una cuenta en https://console.groq.com y genera una clave en **API Keys**. Cópiala y no la compartas con nadie.
2. En su lista de modelos elige uno y **copia su identificador exacto** (por ejemplo, uno de la familia Llama o Qwen; los nombres cambian, por eso no te doy uno fijo).
3. En Supabase: **Edge Functions → Secrets** y crea estos cuatro secretos:
   - `AI_PROVIDER` = `openai`
   - `AI_API_KEY` = tu clave
   - `AI_BASE_URL` = `https://api.groq.com/openai/v1`
   - `AI_MODEL` = el identificador del paso 2
4. **Vuelve a pegar y desplegar** `build-analysis/index.ts` (cambió en la v0.130), con «Verify JWT» **activado**.
5. En el secreto `AI_DAILY_GLOBAL` pon un número acorde al límite gratuito del proveedor (por defecto son 200 al día en total y 10 por persona).
6. Prueba un análisis con la sesión iniciada. Si sale «AI is not configured», falta o está mal uno de los cuatro secretos. Si sale error 502, mira el panel del proveedor (límite alcanzado o modelo mal escrito).

Para volver a Anthropic: borra `AI_PROVIDER` (los otros tres pueden quedarse) y mantén `ANTHROPIC_API_KEY`.

**Qué esperar:** los modelos gratuitos suelen escribir peor que Claude, sobre todo en chino, japonés y ruso, y a veces ignoran el formato de títulos. Pruébalo en tus idiomas. Algunos proveedores pueden usar las peticiones del plan gratuito para mejorar sus productos: lee sus términos (la función solo envía los datos de una build, nunca cuentas ni correos). Y los planes gratuitos pueden cambiar o cerrarse sin aviso: por eso conviene poder volver a Anthropic cuando la web ya tenga comunidad.

## 9. Opcional: enlace de comunidad

Si tienes un canal (Discord, Telegram, un formulario), crea en GitHub una **variable** de repositorio llamada `COMMUNITY_URL` con la dirección completa (debe empezar por `https://`): **Settings → Secrets and variables → Actions → Variables → New repository variable**. Luego **Actions → Deploy → Run workflow**. Aparecerá un enlace en la sección «Beta: qué esperar» de Novedades. Si la dejas vacía o mal escrita, simplemente no aparece nada.

## 10. Imagen de vista previa del enlace

Al compartir `https://nawelm187.github.io/FarmFrame/` en Discord, WhatsApp o Telegram debe verse una tarjeta con el logo y «Warframe farming and planning companion». Esas aplicaciones **guardan en memoria** la vista previa: si la probaste antes de subir esta versión, puede tardar o no cambiar; prueba con un chat nuevo o añade `?v=2` al final del enlace.

## 11. Contraseña mínima y pruebas automáticas (nuevo)

**Contraseña de 12 caracteres.** Al crear o cambiar una contraseña, la web ahora pide **12 o más** caracteres (antes 10). Para que Supabase diga lo mismo: **Authentication → Providers → Email** (o Sign In / Providers, según tu panel) → longitud mínima de contraseña **12**. Quien ya tenía una de 10 u 11 sigue pudiendo entrar.

**Seguridad en GitHub (2 minutos, gratis).** Repositorio → **Settings → Code security**: activa **Secret scanning**, **Push protection** y **Dependabot alerts**. Lo que se encontró en la revisión de seguridad está en `REVISION_ASVS_v0_130.md`.

**Pruebas automáticas de navegador.** Hay un flujo nuevo en **Actions → E2E (browser flows)**. Abre la web construida en un navegador y recorre 19 caminos (builds, prueba de daño, comparar, compartir, imagen, Riven, sin conexión…). **No bloquea el despliegue**: si sale rojo, no se rompe la web, solo hay que mirarlo. Si pasa algo, descarga el artefacto `e2e-screenshots` de esa ejecución y mándamelo. Lo subes junto al resto (incluye la carpeta `e2e` y el archivo `.github/workflows/e2e.yml`; este último hay que subirlo también aunque `.github` no haya cambiado antes: arrastra la carpeta `.github` entera).

## 12. Novedades de uso diario (deshacer, duplicar, atajos, versión nueva, enviar error)

- **Deshacer / Rehacer** en el editor de builds (y Ctrl+Z en PC). Es solo de memoria: al cerrar la pestaña desaparece, pero lo último que hiciste queda guardado.
- **Duplicar** una build desde la lista.
- **Atajos al mantener pulsado el icono** de la app instalada (Android): Builds, Baro, Asistente y Fisuras.
- **Aviso de versión nueva:** si subes una versión y alguien tiene la app abierta, ve «Hay una versión nueva» con un botón Recargar. Sirve para que nadie se quede con la versión vieja.
- **Enviar este error:** si la web falla de verdad, la pantalla de error tiene un botón que manda solo la página y el mensaje del error (sin datos personales) a la tabla de reportes. En `/admin` o en el panel de Supabase (tabla `data_reports`, categoría «App error») verás cuáles llegaron. **Es la forma más rápida de enterarte de fallos en la beta sin que nadie tenga que escribirte.**

## 13. Activar la seguridad de GitHub (Secret scanning, Push protection y Dependabot)

**Desde el móvil:** abre github.com en el **navegador** (no en la app) y pide la **versión de escritorio** (menú del navegador → «Sitio de escritorio»). La app de GitHub puede no mostrar estos ajustes.

**Pasos** (los nombres de los menús cambian de vez en cuando; si no encuentras uno, busca el más parecido: «Advanced Security», «Code security» o «Code security and analysis»):
1. Entra en tu repositorio → pestaña **Settings**.
2. En la barra lateral, sección **Security** → **Advanced Security**.
3. **Dependency graph:** que esté en **Enabled**.
4. **Dependabot alerts:** **Enable** (en repositorios públicos suele venir ya activo).
5. **Dependabot security updates:** **Enable** (crea solo una propuesta cuando hay una vulnerabilidad conocida).
6. **Secret Protection / Secret scanning:** **Enable**. Si aparece **Push protection**, también **Enable**.
7. Vuelve al repositorio → pestaña **Security**: debe mostrar «Dependabot» y «Secret scanning» como activos.

**Si tu repositorio es público** (lo normal con GitHub Pages gratis), esto es gratis. **Si es privado**, Secret scanning y Push protection pueden requerir un plan de pago.

**Qué vas a notar**
- Ya tienes `dependabot.yml`: cada semana GitHub puede abrir **Pull requests** («Bump ...») para actualizar paquetes. **No los fusiones si el CI sale rojo**, y puedes cerrarlos si no te interesan; no pasa nada por ignorarlos al principio. Si una propuesta es de **seguridad** (aviso rojo en la pestaña Security), pídeme que la revise y la aplicamos.
- **Push protection** bloquea una subida si detecta una clave. Es normal que a veces avise sin que haya un secreto real: lee el aviso antes de aceptar «saltar».

**Si alguna vez GitHub te avisa de una clave expuesta (Secret scanning):**
1. **Revoca o rota la clave en su proveedor de inmediato** (Supabase: Project Settings → API keys; Anthropic, Groq u otro: su consola). Borrarla del repositorio **no basta**: queda en el historial.
2. Crea la nueva y ponla **solo** en los secretos de Supabase o en las variables de GitHub, **nunca** en un archivo del proyecto.
3. Cuéntame qué alerta fue y lo repasamos.

**No pruebes Push protection con una clave real.**

## 14. Marcos originales de los mods (ya incluidos en esta versión)

Con tu `modframes.rar` quedaron **10 marcos** en `src/assets/modframes/` (WebP ligeros) y las cartas de mods los usan. Para subirlos basta con **arrastrar la carpeta `src` completa** (como siempre). Qué comprobar: los puntos **O4 a O9** de `PRUEBAS_COMPLETAS_v0_130.md`.

- **Legendary:** la wiki dice que los mods Legendary tienen el marco plateado de los Primed, así que usan `primed.webp`. No falta ninguno.
- **Sobre los derechos:** los marcos son imágenes de Digital Extremes. Siguen valiendo las condiciones de siempre: web **sin fines comerciales**, sin sus logotipos y con el aviso de «no oficial» que ya tiene la web. Cómo obtuviste las imágenes depende de sus Términos de Uso, que no verifiqué. Si dudas, pregúntales por la política de contenido en warframe.com/contentpolicy. Si algún día quieres quitarlos, basta con borrar esos archivos: las cartas vuelven al marco dibujado.

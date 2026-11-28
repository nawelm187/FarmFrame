# Revisión de seguridad de FarmFrame v0.130 (guía OWASP ASVS, nivel 1)

**Qué es:** una revisión **informal** hecha leyendo el código, las reglas de la base de datos (`supabase/schema.sql`), las 3 funciones, la política de contenido (CSP), los flujos de GitHub y el manejo de cuentas, siguiendo los capítulos de OWASP ASVS 4.0.3 como lista de comprobación. **No es una certificación ni una auditoría profesional.** La versión 5 de ASVS reorganiza capítulos y criterios; aquí se usa 4.0.3 solo como guía.

**Lo que no pude ver:** la configuración del panel de Supabase (Auth, copias, registros), los ajustes del repositorio de GitHub, ni el comportamiento real en producción. Eso queda en la sección «Lo que debes comprobar tú».

**Resultado en una frase:** la base es sólida. No encontré fallos graves. Hay 1 corrección hecha (contraseñas), 4 acciones tuyas en paneles y varias observaciones de bajo riesgo.

---

## Cambio hecho en esta versión

| Hallazgo | Corrección |
|---|---|
| **Contraseñas (ASVS V2.1.1):** el formulario pedía 10 caracteres y, si Supabase rechazaba una contraseña débil, el aviso decía «6 caracteres». Incoherente, y por debajo de los 12 que pide ASVS 4.0.3 en nivel 1. | Mínimo **12** al crear o cambiar contraseña, y todos los avisos (9 idiomas) dicen 12. Iniciar sesión no cambia: quien ya tenía una de 10 o 11 sigue entrando. **Debes hacer lo mismo en Supabase** (acción 1). |

---

## Resultado por capítulo

**V1 Arquitectura y modelo de amenazas — OK.** Web estática + 3 funciones + Supabase. La superficie es pequeña y está documentada en `docs/SEGURIDAD.md`.

**V2 Autenticación — OK con una acción tuya.**
- Se usa Supabase Auth (correo con contraseña y enlace por correo). **No guardamos contraseñas** ni inventamos autenticación propia, que es lo que ASVS recomienda.
- El cambio de contraseña y el borrado piden confirmación; el borrado exige escribir el correo.
- Pendiente de panel: mínimo de contraseña, confirmación de correo y límites (acción 1).

**V3 Sesiones — OK (con matiz).** La sesión vive en el almacenamiento del navegador (lo habitual en una web de una sola página). Eso solo es peligroso si alguien logra ejecutar código en la página: la CSP no permite scripts de otros sitios y **no hay ningún uso de `innerHTML`, `dangerouslySetInnerHTML`, `eval` ni `new Function` en `src/`**.

**V4 Control de acceso — OK.**
- Todas las tablas tienen RLS activado y `revoke` explícito a `anon` y `authenticated`; solo se concede lo mínimo.
- `user_state`: cada cuenta solo lee y escribe lo suyo, y se cierra mientras la cuenta está en borrado programado.
- Las funciones `security definer` fijan `search_path = ''` (evita el secuestro de funciones), y las administrativas comprueban `admins` o usan solo `service_role`.
- `admin_stats` exige sesión y pertenecer a `admins`.

**V5 Validación y codificación — OK.**
- React escapa el texto. Datos de terceros: URLs limpiadas con `safeUrl`, forma comprobada antes de usarse.
- Todo lo que viene de fuera se valida: códigos de build (`decodeBuild`, máximo 6000 caracteres), Riven (`cleanRiven`), enemigos guardados (`cleanFavs`), importación de datos (`cleanImport`, solo claves conocidas), sincronización (solo claves conocidas).
- `data_reports`: longitudes limitadas por restricciones de la tabla.
- Funciones: cuerpo limitado a 40 KB leyendo en flujo, tipo de contenido obligatorio, `slug` de market con expresión estricta y servidor de destino fijo (no es un proxy abierto), `lang` solo de una lista.

**V6 Criptografía — OK.** Todo el tráfico es https. No hay criptografía propia. Las claves viven en los secretos de Supabase.

**V7 Errores y registros — OK con mejora posible.** Las funciones devuelven mensajes fijos con un código estable y no filtran detalles del proveedor de IA. No se registran peticiones. Falta una vigilancia activa (ver «más adelante»).

**V8 Protección de datos — OK.** Los datos de cuenta son construcciones y metas del juego (no sensibles). El usuario puede exportar, programar el borrado a 30 días o borrar ya; la purga corre cada noche. La presencia en línea usa un identificador aleatorio por pestaña, sin IP ni cookie.

**V9 Comunicaciones — OK.** HTTPS en GitHub Pages y Supabase; las funciones solo aceptan orígenes de la lista.

**V10 Código malicioso — OK.** No hay scripts de terceros en tiempo de ejecución (`script-src 'self'`). El service worker solo toca archivos propios.

**V11 Lógica de negocio — OK.** La cuota de IA se descuenta solo con una petición válida y antes de la llamada de pago; si no se puede comprobar, se **rechaza** (nunca se permite). Límite por persona y global.

**V12 Archivos — N/A.** No hay subida de archivos. La importación es un JSON que se valida; las imágenes se generan en el navegador.

**V13 API — OK.** Solo POST donde corresponde, `OPTIONS` controlado, sesión verificada contra Supabase, `Cache-Control: no-store` y `nosniff`.

**V14 Configuración y cadena de suministro — OK con matices.**
- Sin claves en el repositorio (búsqueda de patrones de claves: ninguna). Solo va la clave pública, como debe ser.
- Dependabot semanal, `npm audit` en el CI, permisos del flujo del CI en solo lectura.
- Las acciones de GitHub se fijan por versión mayor (`@v4`), no por huella exacta: es más estricto fijarlas por huella, y Dependabot las actualiza.
- La CSP actual está en una etiqueta `<meta>`; ver observaciones.

---

## Observaciones de bajo riesgo (no urgentes)

1. **Sin `frame-ancestors` en GitHub Pages.** Una etiqueta `<meta>` no puede ponerlo, así que otra página podría incrustar FarmFrame. El riesgo es bajo porque las acciones destructivas piden escribir el correo. Se arregla con las cabeceras de `public/_headers` si pasas a Cloudflare Pages (ya preparado en `docs/CLOUDFLARE_PAGES.md`).
2. **`style-src 'unsafe-inline'` e `img-src https:`.** Son concesiones conocidas (estilos en línea de React; imágenes de la comunidad). Aceptables y documentadas.
3. **Límite global de reportes (100 por hora).** Protege la tabla, pero alguien podría llenarlo y tapar reportes legítimos durante una hora. Impacto bajo; se vigila en el panel.
4. **Inyección de instrucciones en la IA.** Un nombre de build o de Riven escrito por la persona viaja como texto a la IA. Solo afecta a **su propia** respuesta: la IA no tiene herramientas ni datos privados y su salida se muestra como texto.
5. **Datos que ve el proveedor de IA.** Solo los datos de la build. Si usas un plan gratuito, lee sus términos (puede usar las peticiones para mejorar productos).
6. **El enlace de «iniciar sesión por correo»** también crea la cuenta si el correo no existe (comportamiento por defecto de Supabase). No revela si un correo está registrado.

---

## Lo que debes comprobar tú (paneles)

1. **Supabase → Authentication → (Providers → Email / Password):** longitud mínima de contraseña **12**; **confirmación de correo activada**; revisar los límites de envío. **No actives CAPTCHA todavía:** la web no envía el token y el registro fallaría (así lo documenta `SUPABASE_DESDE_CERO.md`); queda como mejora futura.
2. **Supabase → Settings:** confirmar qué **copias de seguridad** incluye tu plan (no lo verifiqué) y si hay **alertas** configuradas.
3. **GitHub → Settings → Code security:** activar **Secret scanning**, **Push protection** y **Dependabot alerts / security updates**.
4. **Supabase → Edge Functions → Secrets:** que `ANTHROPIC_API_KEY` o `AI_API_KEY` existen **solo ahí** y que has rotado cualquier clave que alguna vez pegaste en un chat o documento.

## Más adelante
- **Cabeceras reales** con Cloudflare Pages y luego Mozilla Observatory / SecurityHeaders.
- **Escaneo pasivo de OWASP ZAP** una vez antes de abrir la beta pública.
- **Vigilancia:** UptimeRobot (web y `worldstate`) y un reporte de errores propio o Sentry, tras la revisión legal.
- **Revisión profesional** de la política de privacidad antes de publicar.

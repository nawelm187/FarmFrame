# Supabase paso a paso, desde el móvil (sin PC)

Para quien nunca lo ha hecho. Haz los pasos **en orden** y no te saltes el «cómo sé que salió bien». Si algo no coincide, **haz una captura y mándamela** con el número del paso.

**Tiempo:** unos 45 minutos. **Necesitas:** el móvil, tu cuenta de GitHub y los 4 archivos de texto de la carpeta `supabase_copiar` (`1_SQL_tablas_y_seguridad.txt`, `2_funcion_worldstate.txt`, `3_funcion_market.txt`, `4_funcion_build-analysis.txt`).

> **Sobre los nombres de los menús:** Supabase cambia a veces cómo se llaman. Si no encuentras uno, busca el más parecido. Yo no puedo ver tu pantalla.

## Trucos del móvil (léelos primero)
1. Usa el **navegador** (Chrome) y pon **«Sitio de escritorio»** en su menú ⋮. Sin eso, muchos menús de Supabase no aparecen.
2. Abre **dos pestañas**: una con Supabase y otra con el archivo de texto que vas a copiar.
3. **Copiar un archivo:** ábrelo, mantén pulsado el texto → **Seleccionar todo** → **Copiar**. Luego, en Supabase, mantén pulsado el cuadro vacío → **Pegar**.
4. Nunca pegues una clave secreta (`sb_secret_…`, `service_role`, `ANTHROPIC_API_KEY`) en un chat ni en un archivo del proyecto.

---

## Paso 1. Entrar y tener un proyecto
1. Abre https://supabase.com/dashboard e inicia sesión (con GitHub es lo más fácil).
2. **¿Ya tenías un proyecto de FarmFrame?**
   - Si aparece y dice **Paused** (pausado): ábrelo y pulsa **Resume project**. Se puede restaurar hasta 90 días después de la pausa. Si lo consigues, **salta al paso 2**.
   - Si no hay ninguno: pulsa **New project**.
3. En **New project**: nombre `farmframe`; **Database password**: pulsa «Generate» y **guárdala** en un lugar seguro (no la volverás a necesitar a menudo, pero no se puede ver después); **Region**: la más cercana a tus jugadores (por ejemplo, South America para Latinoamérica); plan **Free**. Pulsa **Create new project** y espera 1 o 2 minutos.

**Cómo sé que salió bien:** ves el panel del proyecto con un menú a la izquierda (Table Editor, SQL Editor, Authentication…).

## Paso 2. Copiar los dos datos que necesita la web
1. Menú izquierdo → engranaje **Project Settings** → **API** (a veces **API Keys** o **Data API**).
2. Copia y guarda en tus notas:
   - **Project URL** → algo como `https://abcdefgh.supabase.co`
   - **Publishable key** → empieza por `sb_publishable_`. (Si solo ves una «anon public» antigua, avísame antes de usarla.)
3. **NO copies** la `secret` ni la `service_role`.

**Cómo sé que salió bien:** tienes en notas una dirección `https://…supabase.co` y una clave `sb_publishable_…`.

## Paso 3. Crear las tablas y la seguridad (SQL)
1. Menú izquierdo → **SQL Editor** → **New query**.
2. Abre `1_SQL_tablas_y_seguridad.txt`, copia **todo** y pégalo en el cuadro.
3. Pulsa **Run**.

**Cómo sé que salió bien:** abajo dice **Success** (o «Success. No rows returned»). Si sale un error rojo, **hazle captura**. Ejecutarlo dos veces no rompe nada.
*(Más adelante, si quieres la purga nocturna de cuentas borradas: Database → Extensions → activa `pg_cron` y vuelve a ejecutar el SQL. No es obligatorio ahora.)*

## Paso 4. Subir las 3 funciones
Repite estos pasos **tres veces**, una por función. El nombre debe ser **exactamente** este:

| Nombre de la función | Archivo que pegas | Verify JWT |
|---|---|---|
| `worldstate` | `2_funcion_worldstate.txt` | **Desactivado** |
| `market` | `3_funcion_market.txt` | **Desactivado** |
| `build-analysis` | `4_funcion_build-analysis.txt` | **Activado** |

1. Menú izquierdo → **Edge Functions** → **Deploy a new function** → **Via Editor**.
2. Borra el código de ejemplo, pega el archivo, pon el **nombre exacto** y pulsa **Deploy**.
3. Abre la función → pestaña **Details** o **Settings** → el interruptor **Enforce JWT verification** (o «Verify JWT») según la tabla. Guarda.

**Prueba de `worldstate`:** abre en el navegador `https://TU-PROYECTO.supabase.co/functions/v1/worldstate` (cambia `TU-PROYECTO` por lo de tu Project URL). **Debe salir texto con fisuras** (JSON). Si sale `404`, el nombre no es exacto. Si sale `401`, el interruptor del JWT está activado cuando debía estar desactivado.

## Paso 5. Que el enlace del correo te devuelva a la web
1. Menú izquierdo → **Authentication** → **URL Configuration**.
2. **Site URL:** `https://nawelm187.github.io/FarmFrame/`
3. **Redirect URLs** → añade: `https://nawelm187.github.io/FarmFrame/**`
4. Guarda.
5. Authentication → **Providers** (o **Sign In / Providers**) → **Email**: déjalo **activado**; **confirmar correo** activado; **longitud mínima de contraseña: 12**.
6. **No actives CAPTCHA** (la web aún no envía el token y el registro fallaría).

## Paso 6. Decirle a la web cuál es tu proyecto (GitHub)
1. Abre GitHub (navegador, «Sitio de escritorio») → tu repositorio → **Settings**.
2. Barra lateral → **Secrets and variables** → **Actions** → pestaña **Variables** (no «Secrets») → **New repository variable**.
3. Crea dos variables:
   - Nombre `SUPABASE_URL` → valor: tu Project URL.
   - Nombre `SUPABASE_KEY` → valor: tu `sb_publishable_…`.
4. Pestaña **Actions** → **Deploy** → **Run workflow** → **Run**. Espera 2 a 4 minutos a que salga el ✔ verde.

**Sin estas dos variables la web arranca sin cuentas, sin sincronizar y sin IA.**

## Paso 7. Comprobar que todo funciona
1. Abre https://nawelm187.github.io/FarmFrame/ (recarga fuerte o ciérrala y ábrela).
2. Menú **Cuenta → Fuentes de datos** → **Check all now**: **Supabase, fisuras y market deben salir en OK.**
3. **Cuenta → Perfil**: crea una cuenta con tu correo y una contraseña de **12 o más** caracteres. Debe llegarte un correo; al abrir el enlace vuelves a la web con la sesión iniciada.
4. Marca algo (un favorito) y abre la web en otro navegador con la misma cuenta: debe aparecer.

## Paso 8 (opcional). Hacerte administrador
En **SQL Editor → New query** (después de crear tu cuenta en el paso 7):
```
insert into public.admins (user_id) select id from auth.users where email = 'tu@correo.com';
```
(cambia el correo por el tuyo) y pulsa **Run**. Luego abre la web en `…/FarmFrame/#/admin`.

## Paso 9 (opcional). La IA del análisis de builds
**Edge Functions → Secrets** (o Project Settings → Edge Functions): crea `ANTHROPIC_API_KEY` con tu clave, **o** los cuatro de una IA gratuita (`AI_PROVIDER`, `AI_API_KEY`, `AI_BASE_URL`, `AI_MODEL`; ver sección 8 de `GUIA_PRINCIPIANTES_v0_130.md`). Sin esto, solo falla el botón de IA; todo lo demás funciona.

## Paso 10. Que Supabase no se pause por inactividad
GitHub → **Actions → Keep Supabase awake → Run workflow**. Debe terminar en verde. Desde ahí se ejecuta solo cada 2 días.

---

## Si algo falla

| Síntoma | Qué mirar |
|---|---|
| El SQL da error rojo | Hazle captura. Si menciona `cron` o una extensión, ignóralo por ahora: el SQL está hecho para no fallar sin `pg_cron`. |
| `worldstate` da **404** | El nombre de la función no es exactamente `worldstate` (minúsculas, sin espacios). |
| `worldstate` o `market` dan **401** | Desactiva «Enforce JWT verification» en esa función. |
| **Check all now**: Supabase en rojo | Las variables de GitHub están mal escritas, o no ejecutaste **Deploy** después de crearlas, o el proyecto sigue pausado. |
| La web «no se conecta» a nada | Mira que las variables sean de la pestaña **Variables**, no **Secrets**, y que no tengan espacios al principio o al final. |
| El correo no llega o el enlace no vuelve a la web | Paso 5 (Site URL y Redirect URLs); mira la carpeta de spam. |
| «AI is not configured» | Paso 9: falta el secreto o está mal escrito. |
| «401 Invalid JWT» en el análisis con IA, con sesión iniciada | Desactiva «Enforce JWT verification» solo en `build-analysis`: la función ya comprueba la sesión por su cuenta. |
| Cambié las variables pero la web sigue igual | Ejecuta **Deploy** otra vez y recarga con la pestaña cerrada y abierta. |

## Si te atascas, mándame
1. El **número de paso**.
2. Una **captura** de la pantalla (sin claves a la vista).
3. El **texto del error**, si lo hay.

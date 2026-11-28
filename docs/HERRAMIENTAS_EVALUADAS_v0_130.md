# Herramientas evaluadas para FarmFrame (diseño y seguridad)

Evaluación de los dos catálogos (`herramientas_gratuitas_claude_diseno_web.md` y `catalogo_herramientas_seguridad_web_claude.md`) contra lo que FarmFrame **es de verdad**: una web estática en React + TypeScript + Vite, con CSS propio, publicada en GitHub Pages, con Supabase (base de datos, cuentas y 3 funciones), PWA y 9 idiomas. Sin servidores propios.

**Qué comprobé en el proyecto (no son suposiciones):**
- Dependencias: React, React Router, Supabase, y las fuentes **Inter y Orbitron ya autoalojadas** (Fontsource). Sin Tailwind, sin ESLint/Prettier, sin librería de componentes ni de iconos (los iconos son propios).
- En todo `src/` hay **0 usos** de `innerHTML`, `dangerouslySetInnerHTML`, `eval` o `new Function`: la superficie de XSS es mínima.
- CI: `typecheck`, pruebas, `build` y `npm audit` (alto) en cada cambio. **Dependabot** semanal ya configurado. Un trabajo programado que evita que Supabase se pause.
- Accesibilidad: comprobaciones propias (idioma, nombres, encabezados, contraste básico, tamaño táctil) en todas las rutas.
- Seguridad: CSP, `security-smoke` contra las reglas de la base, cuentas con Supabase Auth (no guardamos contraseñas).

**Qué no verifiqué:** precios, licencias y estado actual de cada herramienta (el propio catálogo avisa de que cambian). Antes de instalar algo, mira su licencia y que siga mantenida.

> Una nota del catálogo de seguridad: **Claude Free no incluye Claude Code**. Muchas herramientas (MCP, skills, plugins) solo se conectan en un entorno de agente local. En este chat no puedo conectarlas, pero sí puedo escribirte las configuraciones y probar lo que se ejecute aquí.

---

## 1. Útiles ahora (gratis, encajan, riesgo bajo)

### Seguridad
| Herramienta | Qué mejora en FarmFrame | Cómo |
|---|---|---|
| **GitHub Secret Scanning + Push Protection** (#85) | Evita subir por error una clave (la de la IA, la secreta de Supabase). Es el fallo más caro y más fácil de cometer. | Repositorio → Settings → Code security → activar *Secret scanning* y *Push protection*. 2 minutos, sin código. Gratis en repositorios públicos. |
| **Dependabot alerts y security updates** (#66) | Ya hay PRs semanales; falta que avise de vulnerabilidades. | Mismo sitio: activar *Dependabot alerts* y *Dependabot security updates*. |
| **OWASP ASVS, Cheat Sheets y Top 10** (#1, #3, #4) | Lista de comprobación para revisar cuentas, permisos de la base, CSP y funciones. | Puedo hacer una **revisión ASVS nivel 1 de FarmFrame** contra el código y las reglas de Supabase y dejarte un informe. |
| **CSP Evaluator** (#113) | Puntúa nuestra política de contenido y señala puntos flojos (el conocido es `unsafe-inline` en estilos). | Web de Google: pega la política de `scripts/csp.mjs`. Gratis. |
| **Playwright como pruebas automáticas** (#204, #305) | **Hecho en esta versión:** `e2e/run.mjs` (19 flujos) y `.github/workflows/e2e.yml`, sin bloquear el despliegue. | Ver la guía, sección 11. |

### Rendimiento y calidad visual
| Herramienta | Qué mejora | Cómo |
|---|---|---|
| **PageSpeed Insights / Lighthouse** (#210, #312) | Notas de rendimiento, accesibilidad y buenas prácticas **en móvil**. Es la medición que más UX real te da ahora. | Desde el móvil: pagespeed.web.dev con tu dirección. Mándame las 4 notas de Inicio y Builds. |
| **WebPageTest** (#219) | Carga en un móvil real y red lenta. | Web gratuita. |
| **Bundle analyzer** (#223) | Decide con datos si conviene dividir `imgindex` (pendiente de la auditoría). | En el PC: `npx vite-bundle-visualizer` (comprueba su documentación). |
| **GIMP o Krita** (#4, #5) | Preparar tus marcos de mods: recortar y dejar el centro transparente. | Solo si tus PNG no vienen ya transparentes. |

---

## 2. Útiles más adelante

| Herramienta | Cuándo y por qué |
|---|---|
| **Cloudflare Pages** (#225) + **Mozilla Observatory, SecurityHeaders, testssl** (#110, #111, #107) | Cuando quieras cabeceras de seguridad reales (hoy GitHub Pages no deja ponerlas; ya hay `docs/CLOUDFLARE_PAGES.md`). Antes de eso, esos analizadores solo dirían «faltan cabeceras». |
| **OWASP ZAP, escaneo pasivo** (#93, #330) | Una vez, antes de abrir la beta al público, con Docker en el PC y **solo contra tu sitio**. |
| **Semgrep CE, Gitleaks Action, OSV-Scanner** (#29, #329, #54) | Como CI de seguridad cuando tengas PC para depurarlo. Hoy lo que escanearían ya lo cubren Dependabot + Secret Scanning y el `grep` limpio. Prepararé un flujo **no bloqueante** para ese momento. |
| **Lighthouse CI** (#312) | Después de tener la primera medición, para que una subida no empeore las notas sin avisar. |
| **ESLint** con reglas de hooks y de seguridad (#33–35) | El proyecto no lo tiene. Útil para cazar errores de hooks; al introducirlo cambia mucho código, así que con reglas mínimas. |
| **UptimeRobot, Healthchecks** (#291, #285) | Aviso si la web o la función `worldstate` se caen; cuando haya comunidad. Gratis con cuota. |
| **Sentry** (#289) | Ver errores reales de usuarios en la beta. Añade un servicio de terceros: exige tocar la CSP y la política de privacidad. Después de la revisión legal. Alternativa propia: reportar errores a la tabla `data_reports`. |
| **Copias de seguridad** (#292–301) | Cuando haya cuentas reales: comprobar qué copias incluye tu plan de Supabase (no lo verifiqué) y, si no hay, programar un volcado propio. |
| **OpenSSF Scorecard** (#67) | Nota de higiene del repositorio. Agradable, no urgente. |
| **Radix UI, Headless UI, Ark UI, Base UI** (#39, #40, #57, #58) | Solo si un lector de pantalla revela problemas en diálogos o menús propios. Reemplazo selectivo, no en bloque. |
| **Testing Library** (#208) | Pruebas de componentes, si los fallos empiezan a ser de interfaz y no de lógica. |
| **Lucide, Phosphor, Tabler** (#105, #108, #107) | Si quieres iconos más uniformes en los botones nuevos (copiar, imagen, compartir). Hoy los iconos son propios y funcionan. |
| **Penpot, Figma, Excalidraw, Inkscape** (#1, #2, #27, #3) | Si algún día rediseñas pantallas, haces bocetos de flujos o una imagen de marca con alguien más. |
| **MCP y skills** (Playwright MCP, Chrome DevTools MCP, GitHub MCP, Frontend Design, Code Review…) | Solo si pasas a **Claude Code** o a un entorno de agente. Instala solo los que revises (código, licencia, permisos); no pongas claves en esa carpeta. |
| **GSAP, Remotion, HyperFrames** | Solo para una página de presentación o clips de promoción (ver el análisis del vídeo). No en la web. |

---

## 3. No útiles o no van con la web

| Grupo | Por qué no |
|---|---|
| **Librerías de componentes completas**: Tailwind, **shadcn/ui** (necesita Tailwind), DaisyUI, Flowbite, Preline, HeroUI, MUI, Ant Design, Chakra, Mantine, Bootstrap, PrimeReact, Fluent… | Chocan con nuestro CSS propio. Reescribir la interfaz sería mucho riesgo para una ganancia de aspecto que ya tenemos. Súmale peso para móviles modestos. |
| **Otros frameworks**: Next, Astro, Svelte, Vue, Nuxt, Angular, Solid, Qwik, Remix, Bun, Turborepo | Cambiar de framework no arregla nada hoy. |
| **Efectos animados**: Magic UI, React Bits, Animate UI, Motion Primitives, AOS, ScrollReveal, **Lenis** (scroll suave), Barba, Swup, Lottie, Rive, Anime.js | Peso y distracción en una herramienta de datos; el scroll suave y las transiciones largas empeoran «reducir movimiento» y la fluidez en móviles modestos. |
| **3D y WebGL**: Three.js, Babylon, React Three Fiber, OGL, regl, Cannon, Rapier, Theatre, Spline, Blender | Pesado, sin aporte a datos de Warframe y malo para móviles modestos. |
| **Carruseles y galerías**: Swiper, Embla, Splide, GLightbox | No hay carruseles. |
| **Ilustraciones, fotos, fondos y generadores** (unDraw, Storyset, Pexels, Unsplash, Haikei, glassmorphism…) | Son adorno; la identidad ya está definida y las fotos de stock no tienen relación con el juego. Cuidado además con licencias. |
| **Generadores de código y editores visuales**: Screenshot to Code, Onlook, DESIGN:OS, Lovable, Bolt, v0, Framer AI, Meshy | Dependen de IA de pago, de Tailwind u otro stack, o tienen licencias con restricciones. |
| **Bases de datos y CMS**: Appwrite, PocketBase, SQLite, MySQL, Mongo, Redis, Strapi, Directus, Payload, Prisma, Drizzle, Hasura | Ya usamos Supabase; no hay servidor propio. |
| **Servidores e infraestructura**: Nginx, Caddy, HAProxy, Traefik, firewalls, ModSecurity, Coraza, CrowdSec, Fail2ban, Wazuh, Suricata, Zeek, Falco, Kubernetes, Docker, Prowler, Checkov, KICS, OPA, Prometheus, Grafana, Loki, Jenkins, Coolify, Dokploy | No tenemos servidores ni contenedores: GitHub Pages y Supabase son gestionados. |
| **Identidad propia**: Keycloak, Authentik, ZITADEL, Ory, OpenFGA, Cerbos, Casbin, Auth.js, Passport, jose, Argon2, SimpleWebAuthn | Usamos Supabase Auth y no guardamos contraseñas: es lo que el propio catálogo recomienda («no inventar autenticación propia»). |
| **Herramientas ofensivas**: Nmap, RustScan, Naabu, Amass, Subfinder, ffuf, feroxbuster, Gobuster, dirsearch, sqlmap, Nikto, Wapiti, Nuclei activo, Burp, Caido, w3af, Strix, Darkmoon | Sitio estático sin servidor propio. Un escáner agresivo contra Supabase (infraestructura compartida) sin leer sus normas puede acabar en bloqueos. Nuestro `security-smoke` ya prueba las reglas de la base. |
| **Fuzzers de API y de carga**: Schemathesis, RESTler, WuppieFuzz, Dredd, k6, Locust, JMeter, Autocannon | Con la clave pública se pueden insertar filas: generarían basura y gastarían la cuota gratuita. Una prueba de carga contra GitHub Pages o Supabase no tiene sentido. |
| **Análisis de otros lenguajes**: Bandit, Brakeman, gosec, cargo-audit, PHPStan, Psalm, Infer, Cppcheck, AFL++, libFuzzer… | No usamos esos lenguajes. |
| **Cadena de suministro avanzada**: Sigstore, Cosign, in-toto, SLSA, GUAC, Tekton Chains, DefectDojo, Faraday | Desproporcionado para este proyecto. |
| **GraphQL** (InQL, graphql-cop, Voyager) | No usamos GraphQL. |

---

## 4. Lo que de verdad mejora la UX hoy

Ninguna herramienta del catálogo de diseño mejora la interfaz más que estas tres cosas, y ninguna se instala:
1. **Medir en un móvil real** (PageSpeed, WebPageTest) y arreglar lo que salga.
2. **Pasar tu lista de pruebas** y corregir lo que falle.
3. **Ver cómo la usa otra persona**: 3 o 4 jugadores de la comunidad con la beta cerrada, mirando dónde se pierden.

## 5. Siguiente paso recomendado
1. Activa Secret Scanning, Push Protection y Dependabot alerts (2 minutos).
2. Mide con PageSpeed Insights desde el móvil y mándame las notas.
3. Si quieres, hago la **revisión ASVS nivel 1** y el **Playwright en CI**.

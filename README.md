# javidesignlabs — portfolio v2

Sitio estático (HTML/CSS/JS vanilla, cero dependencias, cero build) — rediseño
completo tipo estudio sobre la identidad lime/dark original.

## Sistema de diseño

- **Display**: Syne 700/800 (mayúsculas, titulares gigantes)
- **Body**: Instrument Sans
- **Datos/labels**: Space Mono (eyebrows, años, métricas)
- **Paleta**: void `#0B0B09` · cream `#EFEDE3` · lime `#C8FF4D`

## Interacciones

- Secuencia de carga del hero (líneas que entran por máscara)
- Reveals al hacer scroll (IntersectionObserver)
- **Preview flotante que sigue al cursor** en la lista de proyectos (desktop);
  en móvil se muestra la miniatura inline
- Cursor dot con mix-blend-mode difference (solo desktop, respeta reduced-motion)
- Header con blur al hacer scroll, menú móvil fullscreen
- Acordeón de carrera accesible por teclado (Enter/Espacio)
- Marquee de clientes reales (MotoGP, Bolttech, BASF, Desigual…)
- Sección "Results with receipts": métricas reales extraídas de tus case
  studies con su fuente (45% Bolttech, 23% Desigual, 17% MotoGP, 15% portals)
- Navegación secuencial entre case studies ("Next case study →")

## Estructura

Igual que antes: `index.html`, `projects.html`, `about.html`, `404.html`,
`projects/*.html` (los casos publicados; el número lo decide `_ORDER` en `build/data.py`),
`assets/`, y el generador en `build/`.

## Editar contenido

Edita `build/data.py` (textos, métricas PROOF, clientes CLIENTS, capacidades
CAPABILITIES) o `build/templates.py` (header/footer) y ejecuta:

```bash
cd build && python3 generate.py
```

## Imágenes

Enlazadas en vivo desde tu CDN de Framer (framerusercontent.com) y el CV desde
tu Dropbox. Si algún día cierras Framer, descarga esas imágenes a `assets/img/`
y actualiza los `cover_img` en `build/data.py` + los avatares en `PROFILE`.

## Deploy

Push a `main` → GitHub Pages redeploya solo. Nada más que hacer.

## Curaduría del portfolio (revisión 10/2026)

Decisiones tomadas tras la revisión y por qué, para no deshacerlas sin querer:

- **Las cifras son contrato.** Cada métrica de la home aparece idéntica en su caso,
  con una línea de cómo se midió. Si cambias un número en `PROOF` (en `build/data.py`),
  cámbialo también en el `impact` del caso y en el timeline de `CAREER`. El titular
  "Measured, not claimed" depende de eso.
  Cifras vigentes: Supply Chain **40%**, Desigual **23%**, renovaciones MotoGP **17%**,
  partner portals **15%**.
- **Orden y recorte** viven al final de `build/data.py`, en `_ORDER` y `_RETIRED`.
  La home muestra `HOME_FEATURED = 4` casos. Primero va trabajo de design system
  profesional, no el proyecto personal.
- **Casos retirados** (email marketing, landing pages, store locator de 2014): siguen
  en `data.py` pero fuera de `_ORDER`, así que no se publican ni entran en el sitemap.
  Para recuperar uno, basta con añadirlo a `_ORDER` y quitarlo de `_RETIRED`.
- **Autoría**: cada caso tiene `role` concreto y una línea `authorship` que separa lo
  tuyo de lo del equipo. El caso de BASF además lleva `nda` con la nota de confidencialidad.
- **Visuales de BASF y Bolttech** son diagramas SVG propios en `assets/img/<slug>/`,
  redibujados de forma genérica: no hay interfaz real de cliente. Si algún día puedes
  enseñar material real, sustituye el `gallery` del caso.
- **El hero** no ocupa la pantalla completa a propósito: `heroCap()` en `assets/js/main.js`
  limita el titular por altura disponible para que el primer caso asome. Si cambias el
  tamaño del hero, revisa esa constante `RESERVE`.

## Segunda pasada de revisión (23/10/2026, noche)

- **Bolttech es una contribución, no un liderazgo.** El caso dice "Product Designer —
  contributor": componentes, tokens y documentación en Zeroheight; el sistema lo llevaba
  el equipo de diseño. Tiene que seguir coincidiendo con About, el CV y LinkedIn — si
  cambias uno, cambia los tres.
- **BASF no tiene permiso formal**, así que la nota dice "Described at a structural level",
  no "Shown with permission". No la cambies sin tener el permiso por escrito.
- **Los titulares no parten palabras a partir de 375px.** Eso depende de tres cosas:
  `overflow-wrap:normal` en h1/h2/h3, los `clamp()` de `.t-giant` / `.t-sect` y los topes
  por columna (`.process-side`, `.caps-copy`, `.page-hero h1`). Si agrandas un titular,
  vuelve a comprobar a 375px con una palabra larga.
- **Los artefactos de payment-renewal, partner-portals y desigual** son diagramas míos y
  genéricos, igual que los de BASF y Bolttech.

## Tercera pasada: separar el trabajo de BASF en dos casos (25/10/2026)

- **BASF son ahora dos casos, no uno.** `basf-design-system` es el sistema; el portal
  multi-mercado se separó en `basf-customer-portal` con su propio eje: **arquitectura
  multi-mercado**. El caso del sistema se limpió de todo lo que era del portal (el
  problema multi-mercado y su learning se movieron al caso nuevo) — si vuelves a mezclarlos,
  los dos casos pierden el foco.
- **El slug evita el nombre interno del producto a propósito.** Se llama
  `basf-customer-portal`, no el nombre en clave que aparece en el Figma. El nombre interno
  no sale en ningún sitio: ni en la URL, ni en el título, ni en el texto. No lo metas.
- **El caso nuevo lleva el mismo `nda`** que el otro: "Described at a structural level".
  BASF sigue sin permiso formal.
- **Los tres SVG de `assets/img/basf-customer-portal/`** (cover, entry, rules) son diagramas
  míos, redibujados de forma genérica, cada uno con su nota de "no production interface shown".
  Describen decisiones de estructura (país antes del login; reglas de mercado como datos),
  no pantallas reales.
- **`roku-tv-app` está retirado**: era el caso más antiguo y el único sin ningún dato.
  Como todos los retirados, su página pasa a ser un redirect `noindex` a `projects.html`.
- **Los títulos de caso se quedan entre ~25 y ~70 caracteres.** El del portal empezó en 90 y
  ocupaba siete líneas de display en desktop. Si escribes uno más largo, míralo renderizado
  antes de darlo por bueno.

## Imágenes de compartir (og:image)

El `og:image` apuntaba a un asset del CDN de Framer que **era la captura de una plantilla**
("Webstack", de otro diseñador). Al compartir cualquier página salía el portfolio de otro.
Estaba en las 14 páginas.

Ahora las tarjetas son propias y están autoalojadas en `assets/img/og/`:

- `site.png` para home, projects, about, privacy y 404
- una por caso publicado, con su título y su outcome

Se generan con:

```bash
cd build && python3 ogimages.py    # necesita playwright y las woff2 de assets/fonts
```

Reglas para no repetir el error:

- **El `og:image` siempre absoluto y siempre en tu dominio.** Nunca un CDN que no controles.
- **Si cambias el título o el `outcome` de un caso, vuelve a correr `ogimages.py`** — la
  tarjeta lleva el texto quemado en el PNG. `generate.py` avisa si falta alguna tarjeta,
  pero no detecta que una esté desactualizada.
- Los PNG van comprimidos a 128 colores (1,4 MB → 500 KB en total). Si regeneras, vuelve a
  comprimirlos o el repo engorda.
- Después de desplegar, pasa la URL por el validador de LinkedIn/X; los dos cachean el
  preview una temporada.

**Pendiente, del mismo problema:** las portadas de los casos antiguos y tus avatares siguen
servidos desde `framerusercontent.com`. Funcionan, pero el día que cierres Framer desaparecen.
Hay que descargarlas a `assets/img/` y actualizar los `cover_img` de `data.py` y los avatares
de `PROFILE`.

## v19 — home con imagen, resumen de caso, reel, página del sistema y tema claro (11/2026)

- **La home enseña el trabajo sin hover.** Los cuatro destacados son tarjetas con portada
  (`feature_cards()` en `generate.py`). `projects.html` sigue con filas y preview flotante.
- **Cada caso abre con "at a glance"**: objetivo, mi parte y lo que salió. Se compone solo con
  campos que ya existían (`objective`, `role`, los tres primeros títulos de `impact`) — no hay
  texto nuevo que mantener.
- **En los casos con diagramas, el primer artefacto sube** junto al problema; el resto sigue
  tras "Design & implementation".
- **FamilyHub tiene un reel** (`"reel": True` en `data.py`): las capturas reales del caso
  pasando en un marco de móvil, con pausa y respetando `prefers-reduced-motion`.
- **`system.html`** (contenido en `build/system_page.py`) documenta el sistema del propio
  sitio con los componentes reales. Las reglas que lista son cosas que el código hace de
  verdad: si cambias el comportamiento, cambia la regla.
- **Tema claro** = `:root[data-theme="light"]` en `style.css`, solo valores de token. Si un
  componente necesita una regla propia para el tema claro, el fallo está en los tokens.
  `assets/js/theme.js` va en el `<head>` para aplicar el tema guardado antes del primer pintado
  (la CSP no permite script inline). Los diagramas SVG son siempre oscuros, a propósito.
- **Testimonios**: son recomendaciones de LinkedIn. La sección enlaza a ellas y cada cita
  dice "LinkedIn recommendation". Para poner nombre y cargo, rellena `FEEDBACK_AUTHORS` en
  `data.py` — solo con nombres confirmados.
- **Botón flotante móvil**: la flecha no tenía tamaño y partía el texto en tres líneas.

## v20 — liquid glass y movimiento con muelles (12/2026)

Inspirado en Liquid Glass UI (liquidglass.onemorethink.dev, MIT). Esa librería son
componentes de React dibujados en WebGL2; aquí no hay framework, así que el efecto está
rehecho con filtros SVG en `assets/js/glass.js` (sin dependencias, sin copiar su código).

- **Cualquier elemento con `data-glass` es cristal.** Hoy: la barra de la cabecera al hacer
  scroll (se convierte en una píldora flotante), el botón de tema, la tarjeta del hero, el
  botón flotante de móvil, el banner de cookies y la píldora arrastrable de `system.html`.
  Ajustes por elemento: `data-glass-bezel` (ancho del borde que refracta, px),
  `data-glass-scale` (cuánto dobla), `data-glass-frost` (desenfoque), `data-glass-split`
  (separación de color).
- **Chromium** (Chrome, Edge, Arc, Brave): refracción real. Cada superficie lleva su mapa de
  desplazamiento, dibujado a su tamaño y radio, aplicado con `backdrop-filter: url(#…)`.
  Mientras una superficie cambia de tamaño vuelve al esmerilado y el mapa se rehace al parar.
- **Safari y Firefox** no soportan `url()` en `backdrop-filter`: se quedan con el esmerilado
  de `style.css`. Nada depende de la refracción.
- **`prefers-reduced-transparency`**: superficies sólidas. **`prefers-reduced-motion`**: sin
  muelles, sin brillo que sigue al puntero y sin lupa.
- **La lupa**: con ratón, el cursor se convierte en una lente que amplía sobre las imágenes
  de trabajo (portadas, capturas, reel). Solo en Chromium.
- **`--ease-spring`** es un muelle amortiguado en `linear()`. Navegadores sin `linear()` caen a
  `ease`.
- **El texto sobre cristal siempre lleva tinte detrás** (`--glass-tint`, `--glass-strong`). Si
  añades cristal donde hay texto, usa el tinte fuerte.
- **Cache-busting**: los enlaces a CSS y JS llevan `?v=<hash>` (`asset_v()` en `templates.py`),
  así que tras un deploy nadie ve HTML nuevo con estilos viejos.

## v21 — dominio propio: javierdelacruz.com (12/2026)

- La dirección pública es `https://javierdelacruz.com`. Sale de `PROFILE["base_url"]` en
  `build/data.py` (canonicals, sitemap, robots, JSON-LD y las URLs de `og:image`).
- El archivo `CNAME` de la raíz le dice a GitHub Pages qué dominio servir. Tiene que coincidir
  con `base_url`. Si lo borras, el dominio deja de funcionar.
- Con el dominio puesto, `javidesignlabs.github.io/myporfolio/` redirige solo al dominio.
- `javidesignlabs` sigue siendo la marca (logotipo, tarjetas de compartir).
- **El correo de contacto es la dirección `hello` del dominio**, una dirección de reenvío a tu correo
  personal configurada en el registrador. No existe como buzón: si cambias de registrador,
  vuelve a montar el reenvío. El antiguo `hello@javidesignlabs.com` ya no se usa.

## v22 — énfasis en diseñar y construir con IA (12/2026)

- **Sección "AI in the loop"** en la home, entre los casos y "What I do". Su contenido vive en
  `AI_WORK` (`build/data.py`): cuatro ejemplos reales, cada uno con "AI did / I did". Regla:
  solo cosas que haces de verdad y con su prueba; no se añade nada sin confirmarlo.
- Posicionamiento: la línea de la portada, la descripción de la home y de About, About y el
  JSON-LD (`knowsAbout`) mencionan que diseñas y construyes con IA. Nueva capacidad
  "Designing & building with AI".
- La tarjeta de compartir del sitio dice "Design Systems · Built with AI" (`ogimages.py`).

## v23 — Gluecharm no está hecho con IA (12/2026)

- Gluecharm se diseñó a mano. En la sección de IA aparece como "Designing for AI": un producto
  que usa IA, no un trabajo hecho con IA. Lleva sus propias etiquetas ("The AI in the product" /
  "My design") en lugar de "AI did / I did". La sección se titula "Working with AI, and for it".

## v24 — Vetlane concept case + working prototype

- New case `projects/vetlane.html`: a self-initiated, fictional B2B supplies portal for vet clinics and its clinic-staff app. Labelled as a concept; authorship says the Figma library, screens and prototype were built with AI under Javi's direction.
- New prototype `prototypes/vetlane/` (vanilla HTML/CSS/JS, strict CSP, `noindex`): portal + phone side by side sharing one state — scan adds to the portal cart, market switch changes checkout rules, the probe reading gates receipt, reports become portal claims. Tokens are the Figma variables as `--vl-*`.
- Screens exported from the VettAPP Figma file live in `assets/img/vetlane/`.
- Generator: `gallery_wide`, `app_gallery`, `prototype` + `prototype_note` fields; prototype button in the case rail.
- Order: Vetlane is the 3rd case, so it shows on the home page (Bolttech drops to the projects list).

## v25 — Velomend concept case + working prototype

- New case `projects/velomend.html`: fictional ops tool that routes repair jobs for a shared e-bike/e-scooter fleet to workshops. Concept, not derived from any client product; same authorship wording as Vetlane.
- New prototype `prototypes/velomend/` with a real rules engine over a week of seeded fictional jobs: reorder/toggle rules, shadowed-rule detection and fix, builder with live replay preview and auto-placement, CSV import with inline fixes, jobs board with rule traceability, manual pick, and a workshop view. IBM Plex fonts (OFL) bundled locally.
- Figma source: "Velomend — concept" in Javi's personal team.
- Order: Velomend is the 4th case (home shows BASF DS, BASF portal, Vetlane, Velomend).

## v26 — Human hero + working-together block

- Hero opens with "Hi, I'm Javi." and a one-line positioning; meta labels kept.
- New home section "Good vibes, clear talk" (before Team feedback): three points on how Javi works with people, from his own description.

## v27 — SEO pass + no third-party images

- All photos and covers now served from this domain (assets/img/profile, assets/img/<slug>/cover.*). Framer removed from the CSP and the privacy page.
- SaaS Supply Chain cover replaced by an abstract illustration (cover.svg). The old cover.webp showed an internal login screen: delete it from the repo with `git rm`.
- Titles end in "Javier de la Cruz"; og:site_name updated. Per-case `seo_title` / `seo_desc` keep titles ≤ 65 and descriptions 110–158 chars.
- Sitemap carries <lastmod>.

## v29 — Restore work lost in v20

v20 was built from a copy that predated three commits of 12/11/2026. Restored here:
- Named LinkedIn testimonials (4 on the home, 2x2 grid) and FEEDBACK_RESERVE, verbatim from commit 5b27ddf.
- Reduced-motion fix for fit-text headlines and the footer gutter fix (940ddac).
- Email sizing on narrow phones for the footer and About buttons (ce8e14f).
- Avatar width/height and root-relative paths.

## v30 — Contact address hidden from scrapers

- The address is stored in two halves (`mail_user`, `mail_domain`) and never written whole in the repo or the built HTML. Elements carry `.js-mail` with `data-u`/`data-d`; main.js builds the `mailto:` links and visible text on load. Without JS, links fall back to the About page and the text reads "hello at javierdelacruz.com".
- Email removed from the Person JSON-LD.

## v31/v32 — Availability copy

- Hero card: "Let's talk". Footer: "Always connected — Las Palmas ↔ Madrid". About photo keeps "● Available" (reads as online status).
- "Book a call" labels read "Let's talk" (same Cal.com link).

## v33 — 2026 revisits of the Dorna work

- Payment renewal, VideoPass landings and the Roku TV app each get a "Revisited in 2026" block after the original: what changed, the redesigned screens and a note that it's a personal revisit, not what shipped.
- Landings and Roku are back in the projects list (they were retired for being thin; the revisit gives them substance). New `revisit` field in data.py; screens in `assets/img/<slug>/revisit-*.webp`.
- Figma source: "Dorna revisits — 2026" in Javi's personal team (tokens, text styles, 5 mobile renewal screens, a desktop landing, two Roku TV screens). No Dorna logos or race photography used.

## v34 — Dorna 2026 prototypes

Three clickable demos for the "Revisited in 2026" blocks, linked from each case (rail button + "Try the 2026 prototype"):

- `prototypes/dorna/renewal/` — mobile renewal flow: switch plans, undo, turn auto-renew off/on, simulated failed payment and card update.
- `prototypes/dorna/landing/` — responsive VideoPass landing: weekend schedule in the visitor's time zone, countdown, plan drawer, FAQ, sticky mobile CTA.
- `prototypes/dorna/roku/` — 10-foot TV UI driven by arrow keys / on-screen remote: code sign-in, home rows, live player with camera picker.

All data is illustrative; no Dorna logos or race photography. Fonts (Barlow, Barlow Condensed, JetBrains Mono, OFL) are self-hosted under `prototypes/dorna/fonts/`.

## v35 — Gluecharm with the real screens

- Case `saas-process-modeling` now shows four original screens from the 2022–23 Figma file (Story Maker, Applications, Use case builder, Review mode) and a new cover cropped from Review mode.
- `prototypes/gluecharm/` — clickable rebuild: three questions → generated story, Copilot suggestions that write into the acceptance criteria, per-section regenerate, comments, Markdown download, and a use case flow that can be edited and validated. Scripted AI, no network. Inter and Work Sans self-hosted (OFL).

## v36 — name instead of brand

Header logo, footer, share cards and the redirect page now say "Javier de la Cruz" instead of "javidesignlabs". The name stays on one line down to 320px.

## v37 — copyright notice

- Footer: "© year Javier de la Cruz · All rights reserved", linking to "Privacy & legal".
- Privacy page renamed "Privacy & legal", with a Copyright & use section (all rights reserved; links and short quotes with credit are fine; client brands belong to their owners; removal request and legal action under Spanish IP law).
- robots.txt refuses AI-training crawlers (GPTBot, ClaudeBot, Google-Extended, CCBot…) while search engines and AI search assistants can still index the site.
- Case images can't be dragged to the desktop (a deterrent, not protection).

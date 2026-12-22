# Planos y Proyectos — sitio web

Sitio de Marcelo Abel Todesco, Maestro Mayor de Obras en Olavarría. Concepto: **"Todo empieza con un trazo"**: la portada dibuja una planta ilustrativa sobre papel milimetrado y, al hacer scroll, la planta se inclina y los muros se levantan hasta formar un volumen.

Este rediseño reemplaza a la versión anterior en React (disponible en el historial de git, commit `1ad7e19`). El hosting no se actualiza solo: el sitio publicado cambia recién cuando se sube el build (ver [Despliegue](#despliegue)).

- Diseño y reglas visuales: [DESIGN_SYSTEM.md](./DESIGN_SYSTEM.md)
- Datos que faltan o hay que confirmar con el cliente: [CONTENT_PENDING.md](./CONTENT_PENDING.md)
- Capturas en 375, 390, 768, 1024, 1440 y 1920 px, claro y oscuro: [`screenshots/`](./screenshots)

## Stack

| Pieza | Uso |
| --- | --- |
| Astro 7 (estático) | páginas, imágenes optimizadas (AVIF/WebP), sitemap |
| TypeScript estricto | datos, scripts y tests |
| Tailwind CSS 4 | utilidades sobre tokens propios (`src/styles/global.css`) |
| GSAP + ScrollTrigger | animación de la portada y línea del proceso |
| SVG + CSS 3D | planta dibujada y volumen extruido (sin Three.js) |
| Fuentes locales (Fontsource) | Manrope, Instrument Serif, IBM Plex Mono |
| Playwright | tests de interacción y capturas |
| PHP (`public/api/contacto.php`) | envío del formulario en hosting compartido |

Lenis y Three.js no se usaron: el scroll nativo y CSS 3D alcanzan para el efecto y mantienen el JS de la home en unos 45 KB gzip.

## Requisitos

- Node **22.23 o superior** (probado con Node 24.11)
- npm
- Para los tests: `npx playwright install chromium` la primera vez

## Uso

```bash
npm install
npm run dev          # http://localhost:4321
npm run build        # genera dist/
npm run preview      # sirve dist/ para revisar el build
npm run check        # typecheck (astro check)
npm run lint         # eslint
npm test             # tests de Playwright (hace build y levanta preview en :4322)
npm run screenshots  # regenera las capturas en screenshots/
```

## Estructura

```
.
├─ public/
│  ├─ api/contacto.php      endpoint del formulario
│  ├─ .htaccess             https, sin www, cache, cabeceras de seguridad, 404
│  ├─ _astro/.htaccess      cache inmutable para assets con hash
│  ├─ brand/logo-mat.png    logo actual (se usa como máscara, toma el color del tema)
│  └─ robots.txt
├─ src/
│  ├─ data/                 TODO el contenido editable
│  │  ├─ site.ts            datos de contacto, WhatsApp, ubicación, navegación
│  │  ├─ services.ts        servicios
│  │  ├─ projects.ts        proyectos, categorías y destacados
│  │  ├─ content.ts         preguntas frecuentes, pasos del proceso, testimonios
│  │  └─ plan.ts            geometría de la planta ilustrativa (SVG y 3D)
│  ├─ assets/projects/      imágenes de obras (se optimizan en el build)
│  ├─ components/{home,plan,ui}/
│  ├─ layouts/BaseLayout.astro   meta, Open Graph, canonical, Schema.org, tema
│  ├─ pages/                index, proyectos, proyecto/[id], 404
│  ├─ scripts/              tema, menú, hero, formulario, visor de imágenes
│  └─ styles/global.css     tokens de color, tipografía y componentes base
└─ tests/                   site.spec.ts (funcional) y screenshots.spec.ts
```

## Editar contenido

Todo el texto y los datos viven en `src/data/`. No hace falta tocar componentes.

- **WhatsApp**: el número está una sola vez en `site.ts` (`phone.whatsapp`, formato internacional sin `+`). Los mensajes predefinidos están en `whatsappMessages` y cada servicio tiene el suyo en `services.ts`.
- **Agregar un proyecto**: copiar la imagen a `src/assets/projects/` y sumar una entrada en `projects.ts` con `id`, `title`, `category` e `images` (`file`, `kind: 'render' | 'foto'`, `alt`). Los campos `location`, `year`, `surface`, `intervention` y `description` son opcionales y solo se muestran si existen.
- **Comparador render / obra**: agregar `compare: { before, after }` al proyecto. El componente solo aparece si ese dato existe.
- **Destacados de la portada**: `featuredIds` en `projects.ts`.
- **Testimonios**: `testimonials` en `content.ts`. Mientras el arreglo esté vacío la sección no se muestra y la numeración de secciones se ajusta sola.
- **Dirección pública**: `location.showStreet` en `site.ts`. En `false` se oculta la calle en todo el sitio y en el Schema.org.

## Formulario de contacto

El formulario valida en el navegador y envía por `fetch` a `site.formEndpoint` (`/api/contacto.php`). **Solo muestra "¡Gracias!" si el servidor responde `{ "ok": true }`.** Cualquier otra respuesta (error HTTP, HTML, JSON sin `ok`) muestra un error con un enlace a WhatsApp que incluye el mensaje escrito. No hay envíos simulados.

El endpoint PHP incluido:

- valida de nuevo del lado del servidor y responde `422` con los campos inválidos
- filtra bots con un campo trampa (`empresa`) y un tiempo mínimo de 3 s
- limpia saltos de línea para evitar inyección de cabeceras
- envía con `mail()` y responde `502` si `mail()` falla

### Para dejarlo funcionando

1. Confirmar que el hosting tiene PHP 8.1+ con `mail()` habilitado.
2. En `public/api/contacto.php` revisar `FORM_TO` (destino, hoy `marcetodesco@gmail.com`) y `FORM_FROM`.
3. `FORM_FROM` tiene que ser una casilla **real del dominio** (por ejemplo `web@planosyproyectos.com.ar`). Si no existe, crearla en el panel del hosting. Usar una dirección de Gmail como remitente hace que los correos terminen en spam o se rechacen.
4. Agregar los registros SPF (y DKIM si el hosting lo ofrece) del dominio.
5. Hacer un envío real desde el sitio publicado y confirmar que llega.

Si el hosting no permite `mail()`, hay dos alternativas sin cambiar el frontend: reemplazar `mail()` por PHPMailer con SMTP autenticado, o apuntar `site.formEndpoint` a un servicio externo (Formspree, Web3Forms, etc.) que responda JSON. Si ese servicio no devuelve `{ "ok": true }`, ajustar la condición de éxito en `src/scripts/contact-form.ts`.

## Despliegue

El sitio es 100 % estático más un archivo PHP, apto para el hosting compartido actual.

1. `npm run build`
2. Subir **el contenido** de `dist/` (no la carpeta) a la raíz pública del dominio (`public_html/`). Incluye `.htaccess`, `_astro/.htaccess` y `api/contacto.php`. Los archivos que empiezan con punto suelen estar ocultos en el cliente FTP: verificar que se suban.
3. Configurar el formulario como se explica arriba.
4. Probar: `/`, `/proyectos/`, una ficha `/proyecto/10/`, una URL inexistente (debe mostrar la 404 propia), el formulario y el cambio de tema.
5. En Google Search Console, enviar `https://planosyproyectos.com.ar/sitemap-index.xml`.

Notas:

- El `.htaccess` fuerza `https` y quita el `www`. Si el certificado SSL todavía no está activo, comentar esas reglas antes de subir.
- Las URL de la web vieja (`/proyecto/:id`) se mantienen, así que los enlaces existentes siguen funcionando (y ahora existen como páginas reales en vez de dar 404).
- **Antes de reemplazar la web publicada, hacer un backup completo de `public_html/`.** Este reemplazo no se hizo y requiere autorización.

## Resultados verificados

Medidos el 21/12/2026 sobre `astro preview` local (no sobre el hosting real).

| Verificación | Resultado |
| --- | --- |
| `npm run check` | 0 errores, 0 advertencias, 0 sugerencias (42 archivos) |
| `npm run lint` | sin errores |
| `npm run build` | 36 páginas, sitemap generado |
| `npm test` | 18 de 18 tests aprobados |
| `npm run screenshots` | 12 de 12 (6 anchos × 2 temas) |
| Endpoint PHP (`php -S` local) | 405 con GET, 422 con datos inválidos, honeypot y envío rápido descartados. `mail()` no se probó para no enviar correos reales |

Lighthouse 12 (rendimiento / accesibilidad / buenas prácticas / SEO):

| Página | Móvil | Escritorio | LCP móvil | CLS |
| --- | --- | --- | --- | --- |
| `/` | 97 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 2,2 s | 0 |
| `/proyectos/` | 99 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 2,0 s | 0 |
| `/proyecto/10/` | 100 / 100 / 100 / 100 | 100 / 100 / 100 / 100 | 1,7 s | 0 |

En producción los números dependen del hosting (compresión, HTTP/2, latencia). Repetir la medición después de publicar.

## Accesibilidad y movimiento

- Con `prefers-reduced-motion: reduce` la planta aparece completa sin animación, no hay pin de scroll y el volumen 3D no se muestra.
- Todo el contenido es visible sin JavaScript. Las animaciones de entrada solo se activan cuando hay JS.
- La planta tiene descripción textual y la leyenda "Planta ilustrativa · no corresponde a una obra realizada".
- Menú móvil, visor de imágenes y acordeón funcionan con teclado. El foco vuelve al elemento que abrió el visor o el menú.

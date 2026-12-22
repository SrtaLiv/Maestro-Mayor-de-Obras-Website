# Sistema de diseño — Planos y Proyectos

## Idea

**"Todo empieza con un trazo."** El sitio se lee como una lámina técnica: papel, grafito, una línea bronce que marca lo importante. La narrativa va de la idea al trazo, del trazo al plano, del plano al proyecto y del proyecto a la vivienda.

- **Modo claro, "lámina sobre papel"**: papel cálido, tinta grafito, cotas bronce.
- **Modo oscuro, "mesa de dibujo técnico"**: carbón, líneas claras, tapas de muros en bronce.

Reglas que no se negocian:

- Esquinas rectas en todo. Sin pastillas, sin tarjetas redondeadas.
- Sin degradés decorativos, glassmorphism ni brillos.
- Sin grillas de tarjetas repetidas. Las listas son editoriales: filas, filetes y números al margen.
- La cuadrícula de fondo solo aparece donde hay "dibujo" (portada, contacto, ubicación), porque ahí funciona como papel milimetrado.
- Nada de contenido inventado: si falta un dato, el componente no se muestra (ver `CONTENT_PENDING.md`).
- Sin etiquetas ni antetítulos sobre los títulos ("01 Servicios", "Archivo"). El título habla solo. Los números quedan solo donde marcan una secuencia real (pasos del proceso, lista de servicios, código de ficha P-xx).
- Sin fondos ni rellenos translúcidos: superficies, rellenos y estados usan colores sólidos. La única excepción son las líneas de 1 px (filetes, cuadrícula de cotas, cruz del cursor) y el fondo del visor de imágenes.
- Sin colores pastel.

## Color

Definidos como variables CSS en `src/styles/global.css` y expuestos a Tailwind con `@theme inline` (`bg-paper`, `text-ink`, `text-muted`, `text-bronze-ink`, `border-line`…). El tema se cambia con `data-theme` en `<html>`.

| Token | Claro | Oscuro | Uso |
| --- | --- | --- | --- |
| `--paper` | `#F7F5F0` | `#141615` | fondo |
| `--paper-2` | `#EFECE5` | `#1B1D1B` | bandas (Historia), recuadros de dibujo |
| `--concrete` | `#D6D3CC` | `#242724` | superficies neutras |
| `--ink` | `#151615` | `#F5F2EB` | títulos |
| `--ink-2` | `#242522` | `#E4E0D7` | texto de lectura, botón primario |
| `--muted` | `#5E5F5A` | `#A9A69E` | texto secundario |
| `--bronze` | `#A47C52` | `#C9A47B` | líneas, nodos, cotas, foco |
| `--bronze-ink` | `#8A6540` | `#C9A47B` | texto en bronce |
| `--line` / `--line-strong` | grafito 16 % / 38 % | papel 14 % / 34 % | filetes y bordes (solo líneas) |
| `--grid` / `--grid-major` | `#ECEBE6` / `#E4E2DE` | `#1C1E1D` / `#242524` | cuadrícula del papel |
| `--plan-room` | `#EBE8E1` | `#2A2823` | relleno de ambientes en la planta |
| `--model-face` | `#F7F5F0` | `#242724` | caras de los muros en 3D |

Contraste verificado sobre el fondo:

- **Modo claro**
  - `#A47C52` da 3,45:1. Por eso el bronce claro **solo se usa en líneas**; el texto bronce usa `--bronze-ink` `#8A6540` (4,8:1).
  - `--muted` da 5,91:1.
- **Modo oscuro**
  - El bronce `#C9A47B` da 7,86:1.
  - `--muted` da 7,47:1.

Lighthouse marca 100 en accesibilidad en las tres plantillas.

Tema: respeta `prefers-color-scheme` mientras el usuario no elija; la elección se guarda en `localStorage('theme')`. Un script en el `<head>` aplica el tema antes de pintar, así no hay parpadeo.

## Tipografía

| Familia | Rol | Dónde |
| --- | --- | --- |
| **Manrope** (variable) | voz principal | títulos, texto, botones |
| **Instrument Serif** | voz personal, una sola vez por sección como mucho | la cita de Historia |
| **IBM Plex Mono** | rótulos técnicos | cotas, numeración, metadatos, etiquetas `.tech` |

Las tres fuentes se sirven localmente (Fontsource), sin Google Fonts.

Escala fluida (variables en `:root`):

| Paso | Valor | Uso |
| --- | --- | --- |
| `--step--1` | 0.8125rem | `.tech` (mono) |
| `--step-0` | 1.0625rem | cuerpo |
| `--step-1` | 1.25 → 1.5rem | `.lead`, títulos de servicio |
| `--step-2` | 1.6 → 2.25rem | subtítulos |
| `--step-3` | 2.4 → 4.5rem | `.h-section` (h2) |
| `--step-4` | 2.75 → 6rem | h1 de portada |

- Títulos: peso 600, interletrado −0.03em (−0.04em en display, nunca más cerrado) y `text-wrap: balance`.
- Cuerpo: interlineado 1.6.
- Medida máxima de los textos de lectura: unos 40rem.

## Espacio y grilla

- `--gutter: clamp(1.25rem, 4vw, 4rem)` para los márgenes laterales. `.shell` tiene un máximo de 96rem.
- `--section: clamp(5.5rem, 11vw, 10rem)` de separación vertical entre secciones.
- Grilla editorial de 12 columnas desde `md`: los títulos de sección arrancan en la columna 4 y dejan un margen de lámina a la izquierda.
- La galería de proyectos es asimétrica a propósito: los anchos y desplazamientos verticales cambian por fila.

## Componentes

| Componente | Notas |
| --- | --- |
| `Header` | fijo; al hacer scroll toma fondo papel y un filete. La navegación completa aparece desde 80rem; debajo, un menú a pantalla completa (Esc cierra, el foco vuelve al botón) |
| `SectionHeader` | h2 desde la columna 4 y bajada opcional, sin antetítulo |
| `.btn-primary` / `.btn-line` | rectángulos de 3rem de alto mínimo; el primario pasa a bronce en hover |
| `.link-line` | subrayado de 1px que se redibuja en hover |
| `ProjectCard` | imagen con `<Picture>` (AVIF/WebP), código `P-xx`, título, categoría y si es **render o fotografía** |
| `Lightbox` | `<dialog>` nativo, flechas del teclado, contador, enlace a la ficha |
| `Compare` | deslizador antes/después; solo existe si el proyecto tiene `compare` |
| Servicios | lista numerada; en escritorio un panel de vista previa sigue al cursor (dibujo técnico o foto) |
| Proceso | línea de lápiz que se dibuja con el scroll, nodos en rombo, un dibujo técnico por paso |
| `Faq` | `<details>/<summary>` con transición de altura (`interpolate-size`) |
| `Location` | fachada estática; el mapa de Google solo se carga al hacer clic |
| `Contact` | campos con filete inferior, errores en línea, estado "Enviando…" con fondo sólido y confirmación real |
| `FloatingWhatsApp` | rectángulo grafito; aparece al pasar el CTA de la portada y se oculta en Contacto y el pie |
| `TechDrawing` | ocho dibujos SVG (planta, municipal, asesoramiento, presupuesto, croquis, relevamiento, entrega, fachada) en `currentColor`, con opción de dibujarse al entrar en pantalla |

## La planta y el volumen

- `src/data/plan.ts` es la única fuente de la geometría:
  - planta de 12 × 8 m;
  - muros como rectángulos cortados en cada abertura;
  - ventanas, puertas con arco de giro, ambientes con superficie calculada, mobiliario, ejes y cotas.
- `PlanDrawing.astro` la dibuja en SVG y `Hero.astro` arma con los mismos datos el modelo en CSS 3D, así muros y volumen siempre coinciden.

Secuencia (solo con JS y sin movimiento reducido):

1. Aparece la cuadrícula.
2. Ejes y cotas, en trazo fino bronce.
3. Los muros se dibujan con `stroke-dashoffset` y `pathLength="1"`; cada elemento lleva su propio retardo (`--d`) y duración (`--t`).
4. El macizo (poché) se rellena encima del contorno para tapar las uniones.
5. Aberturas, puertas con su arco, mobiliario y rótulos de ambientes.
6. Con el scroll:
   - ≥ 64rem: la sección queda fijada y GSAP mueve `--tilt`, `--spin`, `--zoom` y `--rise`;
   - en móvil: no se fija y la animación acompaña el paso de la sección.
7. El plano se inclina y los muros suben hasta 2,60 m. El rótulo cambia a "Volumen ilustrativo".

Interacción:

- En escritorio, una cruz de replanteo sigue al cursor y muestra las coordenadas en metros.
- Si el usuario empieza a hacer scroll antes de que termine el dibujo, este se completa al instante.

Leyenda fija: **"Planta ilustrativa · no corresponde a una obra realizada"**. La planta no representa ningún trabajo de Marcelo.

## Movimiento

- Curvas: `--ease-out-expo` y `--ease-out-quart`. Sin rebotes ni elásticos.
- Se anima solo `transform`, `opacity` y `stroke-dashoffset`.
- Entradas con `[data-reveal]`: desplazamiento corto y opacidad, una sola vez, vía IntersectionObserver.
- Las imágenes de proyectos hacen un leve "acercamiento" al entrar en pantalla, no en hover.
- **`prefers-reduced-motion: reduce`**: la planta se muestra completa y estática, sin pin ni volumen. La línea del proceso aparece entera y las entradas no se animan.
- Sin JavaScript, todo el contenido es visible.

## Imágenes

- Las fotos de obra pasan por `astro:assets` y salen en AVIF y WebP, con `sizes` por contexto.
- La portada no tiene imagen: el LCP es texto, por eso el LCP móvil queda en 2,2 s.
- Cada imagen declara si es **render** o **fotografía**. Nunca se presenta un render como obra construida.
- La imagen Open Graph se genera a 1200×630 desde una fotografía de obra.

## Voz

- Español rioplatense, voseo respetuoso, primera persona de Marcelo ("Contame", "te respondo").
- Frases cortas y concretas. Sin superlativos ni promesas de plazos o precios.
- Los CTA dicen qué pasa al tocarlos: "Consultar por WhatsApp", "Consultar por planos municipales", "Ver los 33 proyectos".

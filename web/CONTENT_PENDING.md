# Contenido pendiente

Lista de datos que faltan, que hay que confirmar con Marcelo o que se tomaron de la web anterior sin verificación. **No se inventó nada**: donde falta un dato, el componente no se muestra o se usa un texto neutro.

Cada ítem indica dónde se edita una vez confirmado.

## 1. Identidad

- [ ] **Manual de marca y logo en vector (SVG)**. Hoy se usa `LOGO.png` (167 × 74 px, monograma "MAT" en blanco) como máscara para que tome el color del tema. Con un SVG se vería nítido en cualquier tamaño. → `public/brand/`, `src/components/ui/Logo.astro`
- [ ] **Foto profesional de Marcelo**. La sección Historia reserva el espacio con un dibujo de fachada ilustrativo. No se generó ni se usó ninguna persona ficticia. → `src/components/home/About.astro`
- [ ] **Formación, título y matrícula** (número, colegio o consejo profesional, distrito). No se muestran porque no están confirmados. → `src/components/home/About.astro`, `src/data/site.ts`

## 2. Datos de trayectoria

- [ ] **Años de experiencia**. La web anterior decía "+33 años" y también "desde 1996"; las dos cifras no coinciden (1996 son unos 30 años). Se muestra solo **"Desde 1996"** y se omitió el "+33". Confirmar el año real. → `site.since`
- [ ] **"+300 proyectos"**: tomado de la web anterior. Confirmar. → `site.projectsCount`
- [ ] **Texto de presentación y cita** ("Todo empieza con un trazo. Y antes del trazo, una conversación."). Se redactó en primera persona solo con hechos de la web anterior. Validar que Marcelo se sienta representado. → `About.astro`

## 3. Contacto y ubicación

- [ ] **Número de WhatsApp**. En la web anterior figuraba `542284582635`. Para WhatsApp en Argentina el formato correcto es con 9: se configuró `5492284582635`. Probar que el enlace abra el chat correcto desde un celular. → `site.phone`
- [ ] **¿General Paz 3150 es una dirección pública?** Estaba en el mapa de la web anterior. Varias fotos de interiores del archivo están rotuladas "General Paz 3150", lo que sugiere que podría ser una vivienda. Si es privada, poner `location.showStreet = false` (oculta la calle en todo el sitio y en Schema.org) y revisar el título del proyecto P-07. → `src/data/site.ts`, `src/data/projects.ts`
- [ ] **Horarios de atención**. No hay dato; hoy `hours: null` y no se muestran. → `site.location.hours`
- [ ] **Redes sociales verificadas** (Instagram, Facebook, LinkedIn). No se encontró ninguna confirmada; `social: []`. → `site.social`
- [ ] **Zona de trabajo**: se usa "Olavarría y zona". Confirmar localidades concretas. → `site.location.coverage` y la pregunta "¿En qué localidades trabajás?"

## 4. Servicios

Se publicaron solo los seis servicios de la web anterior: proyectos y planos de viviendas, planos municipales, dirección de obra, asesoramiento técnico, presupuestos de obra y proyectos para inversionistas.

- [ ] **Validar las explicaciones y el "Para cuando…"** de cada servicio. Se redactaron a partir de la web anterior. → `src/data/services.ts`
- [ ] **Servicios no confirmados, no publicados**: relevamientos, regularizaciones o planos conforme a obra, cálculo estructural, gestoría municipal. Si Marcelo los ofrece, agregarlos. → `services.ts`

## 5. Proceso de trabajo

- [ ] **Validar los cuatro pasos** (Primera consulta, Relevamiento de necesidades, Desarrollo del proyecto, Revisión y entrega). Son una propuesta genérica, sin plazos. → `src/data/content.ts`

## 6. Preguntas frecuentes

Publicadas siete; ninguna menciona precios, plazos ni requisitos municipales concretos.

- [ ] Validar las tres nuevas: "¿Cómo es el primer contacto?", "¿Cómo puedo pedir un presupuesto?" y "¿En qué localidades trabajás?".
- [ ] Respuestas que Marcelo podría aportar (no se publicaron preguntas sin respuesta confirmada):
  - ¿Cuánto tarda un proyecto o un plano municipal?
  - ¿Qué documentación necesito para empezar?
  - ¿Trabajás sobre viviendas existentes o ampliaciones?
  - ¿Qué tengo que tener antes de la primera consulta (terreno, escritura, ideas)?

→ `src/data/content.ts`

## 7. Proyectos

Las 33 fichas salen de la web anterior. Cambios hechos y dudas:

- [ ] **Títulos corregidos** cuando contradecían la imagen (por ejemplo, fichas que decían "vivienda" y mostraban un edificio). Revisar todos los títulos.
- [ ] **Descripciones eliminadas**. Las de la web anterior eran genéricas, repetidas o no coincidían con la imagen. Hoy cada ficha muestra solo título, categoría e imágenes. → campo `description`
- [ ] **Categorías asignadas mirando las imágenes**. Confirmar.
- [ ] **Render o fotografía**: se marcó según la apariencia de cada imagen. Confirmar sobre todo:
  - P-14 "Complejo Racing": tipo de imagen desconocido, hoy sin etiqueta;
  - P-19 "Edificio Carrión e Ituzaingó": tiene un render y una foto. Confirmar si son el mismo edificio.
- [ ] **P-11 "Cabaña Merlo"**: ¿Merlo es la localidad (San Luis) o el apellido del comitente?
- [ ] **Datos por obra**: localidad, año, superficie y tipo de intervención (obra nueva, ampliación, dirección, solo planos). Los campos existen y aparecen solos al cargarlos. → `location`, `year`, `surface`, `intervention`
- [ ] **Qué hizo Marcelo en cada obra** (proyecto, dirección, planos municipales). Es la información más valiosa para quien visita la web.
- [ ] **Comparador render ↔ obra terminada**: el componente está listo pero no se usa porque no hay pares confirmados del mismo edificio. → campo `compare`
- [ ] **Imágenes en baja resolución** (menos de 1000 px de ancho). Pedir originales:

  | Ficha | Archivo | Tamaño |
  | --- | --- | --- |
  | P-04 Edificio Estrada y Bolívar | estrada-bolivar.jpg | 800 × 600 |
  | P-05 Fogón de piedra | fogon-12.jpg | 480 × 640 |
  | P-15 Edificio contemporáneo | smith.jpg, smith2.jpg | 906 × 453 |
  | P-16 Casa Belén y Cortés | belen-cortes.jpg | 945 × 472 |
  | P-19 Edificio Carrión e Ituzaingó | carrion-ituzaingo2.jpg | 540 × 960 |
  | P-22 Edificio Trabajadores | gonzalez-trabajadores.jpg | 776 × 720 |
  | P-23 Edificio 9 de Julio | montero-9dejulio.jpg | 974 × 827 |
  | P-25 Casa Navarro | navarro-elisa.jpg | 800 × 600 |

  También se ven borrosas P-12 "Capilla" y P-29 "Vivienda Sierra", por eso no están entre las destacadas.
- [ ] **Permisos de uso de imágenes**: confirmar que Marcelo tiene derecho a publicar cada render y foto (algunos renders pueden ser de terceros o de comitentes).
- Se eliminó `carrion-vsarsfield.jpg` por ser idéntica byte a byte a `v-sarsfield-pueblo-nuevo.jpg`.

## 8. Testimonios

- [ ] **No hay testimonios**. La sección existe pero está oculta mientras `testimonials` esté vacío. Cargar solo opiniones reales, con nombre y autorización de la persona. → `src/data/content.ts`

## 9. Formulario y correo

- [ ] **Confirmar el hosting**: PHP 8.1+ con `mail()` habilitado, o datos SMTP.
- [ ] **Crear la casilla del dominio** para `FORM_FROM` (propuesta: `web@planosyproyectos.com.ar`) y configurar SPF/DKIM.
- [ ] **Confirmar el destino** `FORM_TO` (`marcetodesco@gmail.com`).
- [ ] **Hacer un envío real** después de publicar. Mientras no se configure, el formulario muestra error con enlace a WhatsApp. Nunca muestra un éxito falso.
- [ ] **Texto legal sobre datos personales** (Ley 25.326): hoy dice "Uso tus datos solo para responder esta consulta." Validar si alcanza.

→ `public/api/contacto.php`; los pasos están en el README.

## 10. Publicación

- [ ] **Autorización para reemplazar la web publicada**. La web actual (la SPA en React de la raíz del repo) sigue online y no se tocó. Hacer un backup de `public_html/` antes de subir `web/dist/`.
- [ ] **Certificado SSL activo** (el `.htaccess` fuerza https).
- [ ] **Alta en Google Search Console** y envío del sitemap.
- [ ] **Ficha de Google Business Profile**: si existe, enlazarla desde Ubicación y agregar `sameAs` en Schema.org.
- [ ] **`DESIGN.md` de la raíz**: describe la web anterior ("El Cartel de Obra"). Cuando se publique la nueva, reemplazarlo por `web/DESIGN_SYSTEM.md` o archivarlo.

import { site } from './site';

// preguntas: publicadas en el sitio actual o deducidas de datos confirmados.
// las preguntas sobre plazos, documentación y relevamientos esperan respuesta del cliente (CONTENT_PENDING.md).
export const faq = [
  {
    question: '¿Cómo es el primer contacto?',
    answer:
      'Escribime por WhatsApp o completá el formulario contándome qué tenés en mente: si es obra nueva, ampliación o reforma, dónde está el terreno o la casa y qué necesitás. Con eso coordinamos los próximos pasos.',
  },
  {
    question: '¿Cómo puedo pedir un presupuesto?',
    answer:
      'Mandame un mensaje con los datos del proyecto. La elaboración de presupuestos es uno de los servicios que ofrezco, así que lo vemos según el tipo de obra.',
  },
  {
    question: '¿En qué localidades trabajás?',
    answer: `Trabajo en ${site.location.coverage}. Si tu obra está en otra localidad, consultame igual.`,
  },
  {
    question: '¿Qué hace un Maestro Mayor de Obras?',
    answer:
      'Es un profesional especializado en la planificación, dirección y ejecución de proyectos de construcción, que se ocupa de que se cumplan las normativas y los estándares de calidad.',
  },
  {
    question: '¿Puede diseñar y firmar planos?',
    answer:
      'Sí. Un Maestro Mayor de Obras puede diseñar y firmar planos para construcciones de pequeña y mediana escala, siempre dentro del marco legal vigente.',
  },
  {
    question: '¿Cuál es la diferencia con un arquitecto?',
    answer:
      'El Maestro Mayor de Obras está más enfocado en la ejecución y la supervisión técnica de la obra, mientras que el arquitecto se centra más en el diseño y la planificación urbanística.',
  },
  {
    question: '¿Se encarga de presupuestos y cálculo de materiales?',
    answer:
      'Sí. La elaboración de presupuestos detallados y el cálculo de materiales según las necesidades del proyecto es parte del trabajo.',
  },
] as const;

// propuesta inicial de proceso, a validar con el cliente.
export const processSteps = [
  {
    number: '01',
    title: 'Primera consulta',
    text: 'Me contás qué querés hacer: construir, ampliar o reformar. Charlamos por WhatsApp o en persona.',
    drawing: 'sketch',
  },
  {
    number: '02',
    title: 'Relevamiento de necesidades',
    text: 'Vemos el terreno o la construcción existente, cuántos ambientes necesitás y cómo vas a usar la casa.',
    drawing: 'survey',
  },
  {
    number: '03',
    title: 'Desarrollo del proyecto',
    text: 'Paso la idea a planos: distribución, medidas y documentación técnica.',
    drawing: 'plan',
  },
  {
    number: '04',
    title: 'Revisión y entrega',
    text: 'Revisamos juntos cada detalle y te entrego la documentación lista para avanzar.',
    drawing: 'delivery',
  },
] as const;

export type ProcessDrawing = (typeof processSteps)[number]['drawing'];

// testimonios reales del cliente. vacío: la sección no se publica.
export const testimonials: { quote: string; name: string; project?: string }[] = [];

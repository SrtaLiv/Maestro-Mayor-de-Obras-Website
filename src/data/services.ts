// servicios confirmados en el sitio publicado. explicaciones y "problema que resuelve" a validar con el cliente.

export type ServicePreview =
  | { kind: 'drawing'; drawing: 'plan' | 'municipal' | 'advice' | 'budget' }
  | { kind: 'photo'; project: string };

export interface Service {
  id: string;
  title: string;
  summary: string;
  problem: string;
  cta: string;
  whatsapp: string;
  preview: ServicePreview;
}

export const services: Service[] = [
  {
    id: 'proyectos',
    title: 'Proyectos y planos de viviendas',
    summary:
      'Diseño de la vivienda y documentación técnica completa para obra nueva, ampliaciones y reformas.',
    problem: 'Tenés un terreno o una casa y una idea, pero todavía no sabés cómo llevarla al papel.',
    cta: 'Consultar por un proyecto',
    whatsapp: 'Hola Marcelo, vi tu página web y quiero consultarte por el proyecto y los planos de una vivienda.',
    preview: { kind: 'drawing', drawing: 'plan' },
  },
  {
    id: 'planos-municipales',
    title: 'Planos municipales',
    summary: 'Preparación de los planos que se presentan en el municipio para tramitar la obra.',
    problem: 'Necesitás la documentación en regla para construir, ampliar o presentar tu obra.',
    cta: 'Consultar por planos municipales',
    whatsapp: 'Hola Marcelo, vi tu página web y quiero consultarte por planos municipales.',
    preview: { kind: 'drawing', drawing: 'municipal' },
  },
  {
    id: 'direccion-de-obra',
    title: 'Dirección de obra',
    summary: 'Dirección técnica y ejecutiva de la obra, con representación técnica.',
    problem: 'Querés que alguien con oficio controle que lo construido respete el proyecto.',
    cta: 'Consultar por dirección de obra',
    whatsapp: 'Hola Marcelo, vi tu página web y quiero consultarte por la dirección de una obra.',
    preview: { kind: 'photo', project: '27' },
  },
  {
    id: 'asesoramiento',
    title: 'Asesoramiento técnico',
    summary: 'Respuestas y recomendaciones sobre los aspectos técnicos de tu obra, para vos o para otros profesionales.',
    problem: 'Tenés dudas antes de comprar, construir o reformar y necesitás una opinión profesional.',
    cta: 'Hacer una consulta técnica',
    whatsapp: 'Hola Marcelo, vi tu página web y necesito asesoramiento técnico sobre una obra.',
    preview: { kind: 'drawing', drawing: 'advice' },
  },
  {
    id: 'presupuestos',
    title: 'Presupuestos de obra',
    summary: 'Elaboración del presupuesto del proyecto para que sepas qué implica antes de empezar.',
    problem: 'Querés tener una referencia clara de la inversión antes de tomar decisiones.',
    cta: 'Pedir un presupuesto',
    whatsapp: 'Hola Marcelo, vi tu página web y quiero pedirte un presupuesto para una obra.',
    preview: { kind: 'drawing', drawing: 'budget' },
  },
  {
    id: 'inversionistas',
    title: 'Proyectos para inversionistas',
    summary: 'Diseño ajustado a cada lote para aprovechar su potencial, con cálculo estructural para edificaciones.',
    problem: 'Tenés un lote y querés saber qué se puede construir para que la inversión rinda.',
    cta: 'Consultar por un lote',
    whatsapp: 'Hola Marcelo, vi tu página web y quiero consultarte por un proyecto de inversión en un lote.',
    preview: { kind: 'photo', project: '24' },
  },
];

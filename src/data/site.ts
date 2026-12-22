// fuente: sitio publicado (planosyproyectos.com.ar) y datos entregados por el cliente.
// todo dato marcado como pendiente en CONTENT_PENDING.md debe confirmarse antes de publicar.

export const site = {
  url: 'https://planosyproyectos.com.ar',
  brand: 'Planos y Proyectos',
  person: 'Marcelo Abel Todesco',
  profession: 'Maestro Mayor de Obras',
  locale: 'es_AR',
  defaultDescription:
    'Marcelo Abel Todesco, Maestro Mayor de Obras en Olavarría. Planos, planos municipales, proyectos de viviendas, dirección de obra y asesoramiento técnico.',
  email: 'marcetodesco@gmail.com',
  phone: {
    // formato internacional para wa.me: 54 + 9 (celular) + característica sin 0 + número sin 15
    whatsapp: '5492284582635',
    display: '+54 9 2284 58-2635',
    tel: '+5492284582635',
  },
  location: {
    city: 'Olavarría',
    region: 'Buenos Aires',
    country: 'AR',
    postalCode: 'B7400',
    street: 'General Paz 3150',
    coverage: 'Olavarría y zona',
    // publicada en el sitio actual; poner en false si el cliente no quiere difundirla
    showStreet: true,
    hours: null as string | null,
    mapEmbed:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7636.2797845058285!2d-60.32630327995933!3d-36.89549077450638!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x959445ced08374b1%3A0x2e2912fe370e432c!2sGral.%20Paz%203150%2C%20B7400%20Olavarr%C3%ADa%2C%20Provincia%20de%20Buenos%20Aires!5e0!3m2!1ses!2sar!4v1740361977683!5m2!1ses!2sar',
    mapLink: 'https://www.google.com/maps/search/?api=1&query=General+Paz+3150+Olavarr%C3%ADa',
    geo: { lat: -36.89549, lng: -60.32630 },
  },
  // cifras publicadas en el sitio actual; "+33 años" se omitió porque no coincide con 1996
  since: 1996,
  projectsCount: '+300',
  audiences: ['Familias y propietarios', 'Constructores', 'Inversionistas', 'Empresarios'],
  // sin redes verificadas: completar con url real para que aparezcan
  social: [] as { label: string; href: string }[],
  // php en hosting compartido; ver README.md
  formEndpoint: '/api/contacto.php',
  developer: { name: 'Nebula Solutions', href: 'https://nebulasolutions.com' },
} as const;

export const whatsappMessages = {
  default: 'Hola Marcelo, estuve viendo tu página web y me gustaría hacerte una consulta sobre un proyecto.',
  projects: 'Hola Marcelo, estuve viendo los proyectos en tu página web y me gustaría consultarte por uno propio.',
  floating: 'Hola Marcelo, estuve viendo tu página web y me gustaría hacerte una consulta.',
} as const;

export function whatsappUrl(message: string = whatsappMessages.default): string {
  return `https://wa.me/${site.phone.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const nav = [
  { label: 'Inicio', href: '/#inicio' },
  { label: 'Servicios', href: '/#servicios' },
  { label: 'Historia', href: '/#historia' },
  { label: 'Proyectos', href: '/#proyectos' },
  { label: 'Preguntas frecuentes', href: '/#preguntas' },
] as const;

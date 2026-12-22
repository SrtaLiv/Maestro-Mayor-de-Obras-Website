import type { ImageMetadata } from 'astro';

// obras del archivo del cliente. los títulos vienen del sitio publicado y se corrigieron solo cuando
// contradecían la imagen (ej. "vivienda" para un edificio de tres plantas). las descripciones del sitio
// anterior se retiraron porque varias no coincidían con las imágenes: ver CONTENT_PENDING.md.
// solo se muestran los campos completos; completar location, year, surface, intervention y description
// cuando el cliente los confirme.

export const categories = [
  'Viviendas',
  'Edificios de departamentos',
  'Comercial y uso mixto',
  'Institucional y deportivo',
  'Interiores y equipamiento',
] as const;

export type Category = (typeof categories)[number];

export interface ProjectImage {
  file: string;
  alt: string;
  kind?: 'render' | 'foto' | 'plano';
}

export interface Project {
  id: string;
  title: string;
  category: Category;
  images: ProjectImage[];
  location?: string;
  year?: number;
  surface?: string;
  intervention?: string;
  description?: string;
  // comparador plano / render / obra: usar solo cuando las imágenes correspondan a la misma obra
  compare?: { before: string; after: string; beforeLabel: string; afterLabel: string };
}

export const projects: Project[] = [
  {
    id: '1',
    title: 'Edificio Mitre',
    category: 'Edificios de departamentos',
    images: [
      { file: 'gonzalez-mitre.jpg', kind: 'render', alt: 'Render de la fachada de un edificio de cuatro plantas con cochera, balcones y revestimiento de piedra' },
      { file: 'gonzalez-mitre-persp.jpg', kind: 'render', alt: 'Render en perspectiva de un edificio de tres plantas con balcones' },
    ],
  },
  {
    id: '2',
    title: 'Edificio Rivadavia',
    category: 'Edificios de departamentos',
    images: [{ file: 'gonzalez-rivadavia.jpg', kind: 'render', alt: 'Render de un edificio de cuatro plantas con balcones al frente y revestimiento de piedra' }],
  },
  {
    id: '3',
    title: 'Edificio Dorrego',
    category: 'Comercial y uso mixto',
    images: [{ file: 'belendorrego.jpg', kind: 'render', alt: 'Render de un edificio con locales en planta baja y vivienda en planta alta sobre calle Dorrego' }],
  },
  {
    id: '4',
    title: 'Edificio Estrada y Bolívar',
    category: 'Edificios de departamentos',
    images: [{ file: 'estrada-bolivar.jpg', kind: 'render', alt: 'Render de un edificio de tres plantas con cocheras en planta baja y balcón corrido' }],
  },
  {
    id: '5',
    title: 'Fogón de piedra',
    category: 'Interiores y equipamiento',
    images: [{ file: 'fogon-12.jpg', kind: 'foto', alt: 'Fotografía de un fogón construido en piedra' }],
  },
  {
    id: '6',
    title: 'Casa Belén y Berutti',
    category: 'Viviendas',
    images: [{ file: 'belen-berutti.jpg', kind: 'render', alt: 'Render del frente de una vivienda de una planta con grandes aberturas vidriadas' }],
  },
  {
    id: '7',
    title: 'Interiores General Paz 3150',
    category: 'Interiores y equipamiento',
    images: [
      { file: 'paz3150-fogon.jpg', kind: 'foto', alt: 'Fotografía de un comedor con techo de madera y hogar a leña' },
      { file: 'paz3150-hogar.jpg', kind: 'foto', alt: 'Fotografía de un hogar revestido en piedra con estante de madera' },
    ],
  },
  {
    id: '8',
    title: 'Viviendas Carrión',
    category: 'Viviendas',
    images: [{ file: 'carrion-giovanelli.jpg', kind: 'render', alt: 'Render aéreo de un conjunto de viviendas de una planta con patios' }],
  },
  {
    id: '9',
    title: 'Edificio Pueyrredón',
    category: 'Edificios de departamentos',
    images: [{ file: 'gonzalez-pueyrredon.jpg', kind: 'render', alt: 'Render del frente de un edificio angosto de tres plantas' }],
  },
  {
    id: '10',
    title: 'Edificio Riobamba',
    category: 'Edificios de departamentos',
    images: [{ file: 'montero-riobamba2.jpg', kind: 'foto', alt: 'Fotografía de un edificio de departamentos de tres plantas terminado, con marco de color en la fachada' }],
  },
  {
    id: '11',
    title: 'Cabaña Merlo',
    category: 'Viviendas',
    images: [{ file: 'cabana-merlo.jpg', kind: 'foto', alt: 'Fotografía de una vivienda de madera con techo de chapa y galería' }],
  },
  {
    id: '12',
    title: 'Capilla',
    category: 'Institucional y deportivo',
    images: [{ file: 'capilla.jpg', kind: 'render', alt: 'Render de una capilla con techo a dos aguas quebrado, ladrillo visto y campanario con cruz' }],
  },
  {
    id: '13',
    title: 'Proyecto Hornos',
    category: 'Viviendas',
    images: [
      { file: 'saldain.jpg', kind: 'render', alt: 'Render aéreo de viviendas de una planta con galería' },
      { file: 'saldain-hornos.jpg', kind: 'render', alt: 'Render del frente de un edificio de tres plantas' },
    ],
  },
  {
    id: '14',
    title: 'Complejo Racing',
    category: 'Institucional y deportivo',
    images: [{ file: 'racing.jpg', alt: 'Imagen de un edificio con fachada vidriada y una estrella en el frente' }],
  },
  {
    id: '15',
    title: 'Edificio contemporáneo',
    category: 'Comercial y uso mixto',
    images: [
      { file: 'smith.jpg', kind: 'render', alt: 'Render de un edificio de dos plantas con galería de columnas y remate oscuro' },
      { file: 'smith2.jpg', kind: 'render', alt: 'Render de un edificio blanco de dos plantas con detalle de madera' },
    ],
  },
  {
    id: '16',
    title: 'Casa Belén y Cortés',
    category: 'Viviendas',
    images: [{ file: 'belen-cortes.jpg', kind: 'render', alt: 'Render aéreo de una vivienda de una planta con galería vidriada' }],
  },
  {
    id: '17',
    title: 'Edificio Belén y Moya',
    category: 'Comercial y uso mixto',
    images: [{ file: 'belen-moya.jpg', kind: 'render', alt: 'Render de un edificio con frente vidriado en planta baja' }],
  },
  {
    id: '18',
    title: 'Casa Belén y Torres',
    category: 'Viviendas',
    images: [{ file: 'belen-torres.jpg', kind: 'render', alt: 'Render del frente de una construcción de una planta con cuatro módulos' }],
  },
  {
    id: '19',
    title: 'Edificio Carrión e Ituzaingó',
    category: 'Edificios de departamentos',
    images: [
      { file: 'carrion-ituzaingo.jpg', kind: 'render', alt: 'Render de un edificio blanco de cuatro plantas con balcones' },
      { file: 'carrion-ituzaingo2.jpg', kind: 'foto', alt: 'Fotografía de un edificio de departamentos con balcones' },
    ],
  },
  {
    id: '20',
    title: 'Casa Estrada y Leal',
    category: 'Viviendas',
    images: [
      { file: 'estrada-leal1.jpg', kind: 'render', alt: 'Render del frente de una vivienda de una planta con marco rojo en la fachada' },
      { file: 'estrada-leal2.jpg', kind: 'render', alt: 'Render de una vivienda de dos plantas con balcón corrido' },
    ],
  },
  {
    id: '21',
    title: 'Edificio Yrigoyen',
    category: 'Edificios de departamentos',
    images: [{ file: 'gonzalez-yrigoyen.jpg', kind: 'render', alt: 'Render de un edificio de tres plantas con marco rojo en la fachada' }],
  },
  {
    id: '22',
    title: 'Edificio Trabajadores',
    category: 'Edificios de departamentos',
    images: [{ file: 'gonzalez-trabajadores.jpg', kind: 'render', alt: 'Render de un edificio de tres plantas en tonos grises con balcones' }],
  },
  {
    id: '23',
    title: 'Edificio 9 de Julio',
    category: 'Edificios de departamentos',
    images: [{ file: 'montero-9dejulio.jpg', kind: 'render', alt: 'Render de un edificio de tres plantas con revestimiento de piedra y madera' }],
  },
  {
    id: '24',
    title: 'Edificio Irigoyen',
    category: 'Edificios de departamentos',
    images: [{ file: 'montero-irigoyen.jpg', kind: 'render', alt: 'Render de un edificio de tres plantas con volúmenes en gris y amarillo' }],
  },
  {
    id: '25',
    title: 'Casa Navarro',
    category: 'Viviendas',
    images: [{ file: 'navarro-elisa.jpg', kind: 'render', alt: 'Render de una vivienda de dos plantas con escalera exterior' }],
  },
  {
    id: '26',
    title: 'Edificio Pringles y Azopardo',
    category: 'Edificios de departamentos',
    images: [{ file: 'pringles-azop-real.jpg', kind: 'foto', alt: 'Fotografía de un edificio en esquina terminado' }],
  },
  {
    id: '27',
    title: 'Edificio Pringles y Pueyrredón',
    category: 'Comercial y uso mixto',
    images: [{ file: 'pringles-pueyrredon-real.jpg', kind: 'foto', alt: 'Fotografía de un edificio en esquina con local comercial en planta baja' }],
  },
  {
    id: '28',
    title: 'Edificio Paz',
    category: 'Edificios de departamentos',
    images: [
      { file: 'saldain-pazind-1.jpg', kind: 'render', alt: 'Render de un edificio en esquina de tres plantas en tonos grises' },
      { file: 'saldain-pazind2.jpg', kind: 'render', alt: 'Render del mismo edificio desde otra esquina' },
    ],
  },
  {
    id: '29',
    title: 'Vivienda Sierra',
    category: 'Viviendas',
    images: [{ file: 'sierra-cangran.jpg', kind: 'render', alt: 'Render de una vivienda de una planta con pileta y chimenea de piedra' }],
  },
  {
    id: '30',
    title: 'Predio deportivo Independiente',
    category: 'Institucional y deportivo',
    images: [{ file: 'independiente-ln.jpg', kind: 'render', alt: 'Render aéreo de un predio deportivo con cancha y tribunas' }],
  },
  {
    id: '31',
    title: 'Edificio V. Sarsfield y Pueblo Nuevo',
    category: 'Edificios de departamentos',
    images: [{ file: 'v-sarsfield-pueblo-nuevo.jpg', kind: 'render', alt: 'Render de un edificio de tres plantas con balcones y frente de tonos cálidos' }],
  },
  {
    id: '32',
    title: 'Edificio R. Falcón y 9 de Julio',
    category: 'Edificios de departamentos',
    images: [{ file: 'r-fal-9-de-julio.jpg', kind: 'foto', alt: 'Fotografía de un edificio angosto de departamentos terminado' }],
  },
  {
    id: '33',
    title: 'Conjunto residencial',
    category: 'Edificios de departamentos',
    images: [{ file: 'fachada.jpg', kind: 'render', alt: 'Render de un conjunto de dos plantas con fachada de ladrillo y balcones' }],
  },
];

// destacados elegidos por calidad de imagen: priorizar fotos de obra terminada
export const featuredIds = ['10', '7', '21', '26', '32', '2'];

export const kindLabel: Record<NonNullable<ProjectImage['kind']>, string> = {
  render: 'Render',
  foto: 'Fotografía',
  plano: 'Plano',
};

export function getProject(id: string): Project | undefined {
  return projects.find((project) => project.id === id);
}

const imageModules = import.meta.glob<{ default: ImageMetadata }>('/src/assets/projects/*.jpg', { eager: true });

export function projectImage(file: string): ImageMetadata {
  const mod = imageModules[`/src/assets/projects/${file}`];
  if (!mod) throw new Error(`imagen de proyecto inexistente: ${file}`);
  return mod.default;
}

// planta conceptual original (no corresponde a ninguna obra realizada). unidades en centímetros.
// la misma geometría alimenta el dibujo svg y la maqueta 3d, así muros y volumen siempre coinciden.

export interface Rect {
  x: number;
  y: number;
  w: number;
  h: number;
}

export interface Wall extends Rect {
  exterior: boolean;
}

export const plan = {
  width: 1200,
  depth: 800,
  wallHeight: 260,
  viewBox: { x: -230, y: -230, w: 1560, h: 1170 },
};

const ext = (x: number, y: number, w: number, h: number): Wall => ({ x, y, w, h, exterior: true });
const int = (x: number, y: number, w: number, h: number): Wall => ({ x, y, w, h, exterior: false });

// muros cortados en cada abertura
export const walls: Wall[] = [
  // norte (puerta 100-190, ventana estar 330-630, ventana cocina 880-1080)
  ext(0, 0, 100, 30),
  ext(190, 0, 140, 30),
  ext(630, 0, 250, 30),
  ext(1080, 0, 120, 30),
  // sur (ventanas 120-300, 500-580, 820-1040)
  ext(0, 770, 120, 30),
  ext(300, 770, 200, 30),
  ext(580, 770, 240, 30),
  ext(1040, 770, 160, 30),
  // oeste (ventana 140-340)
  ext(0, 30, 30, 110),
  ext(0, 340, 30, 430),
  // este (ventana 560-700)
  ext(1170, 30, 30, 530),
  ext(1170, 700, 30, 70),
  // divisorio estar / dormitorios (puertas 300-380, 480-550, 675-755)
  int(30, 450, 270, 15),
  int(380, 450, 100, 15),
  int(550, 450, 125, 15),
  int(755, 450, 415, 15),
  // dormitorio 1 / baño y baño / dormitorio 2
  int(420, 465, 15, 305),
  int(640, 465, 15, 305),
  // estar / cocina (paso 140-350)
  int(760, 30, 15, 110),
  int(760, 350, 15, 100),
];

export const windows: Rect[] = [
  { x: 330, y: 0, w: 300, h: 30 },
  { x: 880, y: 0, w: 200, h: 30 },
  { x: 120, y: 770, w: 180, h: 30 },
  { x: 500, y: 770, w: 80, h: 30 },
  { x: 820, y: 770, w: 220, h: 30 },
  { x: 0, y: 140, w: 30, h: 200 },
  { x: 1170, y: 560, w: 30, h: 140 },
];

// hinge: bisagra, closed: extremo libre con la puerta cerrada, open: extremo libre con la puerta abierta
export const doors = [
  { hinge: [100, 30], closed: [190, 30], open: [100, 120], sweep: 1 },
  { hinge: [300, 465], closed: [380, 465], open: [300, 545], sweep: 1 },
  { hinge: [550, 465], closed: [480, 465], open: [550, 535], sweep: 0 },
  { hinge: [675, 465], closed: [755, 465], open: [675, 545], sweep: 1 },
] as const;

export const rooms = [
  { id: 'estar', name: 'Estar comedor', x: 30, y: 30, w: 730, h: 420, label: [240, 105] },
  { id: 'cocina', name: 'Cocina', x: 775, y: 30, w: 395, h: 420, label: [930, 280] },
  { id: 'dorm1', name: 'Dormitorio', x: 30, y: 465, w: 390, h: 305, label: [210, 520] },
  { id: 'bano', name: 'Baño', x: 435, y: 465, w: 205, h: 305, label: [537, 625] },
  { id: 'dorm2', name: 'Dormitorio', x: 655, y: 465, w: 515, h: 305, label: [1085, 600] },
] as const;

export function roomArea(room: { w: number; h: number }): string {
  return ((room.w * room.h) / 10000).toFixed(1).replace('.', ',');
}

export function meters(cm: number): string {
  return (cm / 100).toFixed(2).replace('.', ',');
}

// mobiliario simplificado: rect, circle, ellipse, line
export type Shape =
  | { t: 'rect'; x: number; y: number; w: number; h: number; r?: number }
  | { t: 'circle'; cx: number; cy: number; r: number }
  | { t: 'ellipse'; cx: number; cy: number; rx: number; ry: number }
  | { t: 'line'; x1: number; y1: number; x2: number; y2: number };

const chairs = (xs: number[], y: number): Shape[] => xs.map((x) => ({ t: 'rect', x, y, w: 40, h: 36, r: 4 }));

export const furniture: Shape[] = [
  // estar: sillón, mesa ratona, comedor con seis sillas
  { t: 'rect', x: 70, y: 340, w: 240, h: 90, r: 8 },
  { t: 'line', x1: 70, y1: 365, x2: 310, y2: 365 },
  { t: 'rect', x: 120, y: 230, w: 140, h: 60, r: 4 },
  { t: 'rect', x: 450, y: 170, w: 200, h: 100, r: 4 },
  ...chairs([470, 530, 590], 126),
  ...chairs([470, 530, 590], 278),
  // cocina: mesada en l, bacha, anafe, heladera
  { t: 'rect', x: 775, y: 30, w: 395, h: 60 },
  { t: 'rect', x: 1110, y: 90, w: 60, h: 220 },
  { t: 'rect', x: 940, y: 40, w: 80, h: 40, r: 6 },
  { t: 'circle', cx: 1128, cy: 150, r: 11 },
  { t: 'circle', cx: 1152, cy: 150, r: 11 },
  { t: 'circle', cx: 1128, cy: 180, r: 11 },
  { t: 'circle', cx: 1152, cy: 180, r: 11 },
  { t: 'rect', x: 790, y: 375, w: 70, h: 65 },
  // dormitorio 1
  { t: 'rect', x: 130, y: 570, w: 160, h: 190, r: 4 },
  { t: 'rect', x: 145, y: 720, w: 60, h: 30, r: 6 },
  { t: 'rect', x: 215, y: 720, w: 60, h: 30, r: 6 },
  { t: 'line', x1: 130, y1: 640, x2: 290, y2: 640 },
  { t: 'rect', x: 80, y: 715, w: 45, h: 45 },
  { t: 'rect', x: 295, y: 715, w: 45, h: 45 },
  // dormitorio 2
  { t: 'rect', x: 840, y: 570, w: 160, h: 190, r: 4 },
  { t: 'rect', x: 855, y: 720, w: 60, h: 30, r: 6 },
  { t: 'rect', x: 925, y: 720, w: 60, h: 30, r: 6 },
  { t: 'line', x1: 840, y1: 640, x2: 1000, y2: 640 },
  { t: 'rect', x: 1010, y: 470, w: 150, h: 60 },
  { t: 'line', x1: 1085, y1: 470, x2: 1085, y2: 530 },
  // baño: ducha, inodoro, lavatorio
  { t: 'rect', x: 560, y: 470, w: 75, h: 90 },
  { t: 'line', x1: 560, y1: 470, x2: 635, y2: 560 },
  { t: 'line', x1: 635, y1: 470, x2: 560, y2: 560 },
  { t: 'ellipse', cx: 605, cy: 722, rx: 18, ry: 26 },
  { t: 'rect', x: 582, y: 750, w: 46, h: 16, r: 3 },
  { t: 'rect', x: 445, y: 700, w: 60, h: 60, r: 4 },
  { t: 'ellipse', cx: 475, cy: 732, rx: 20, ry: 16 },
];

// ejes estructurales: posición en cm sobre el eje de cada muro
export const axes = {
  vertical: [
    { id: 'A', at: 15 },
    { id: 'B', at: 427.5 },
    { id: 'C', at: 767.5 },
    { id: 'D', at: 1185 },
  ],
  horizontal: [
    { id: '1', at: 15 },
    { id: '2', at: 457.5 },
    { id: '3', at: 785 },
  ],
};

// cotas: from/to en cm sobre el eje, offset: distancia al edificio
export const dimensions = {
  top: [
    { from: 0, to: 760, offset: 60 },
    { from: 760, to: 1200, offset: 60 },
    { from: 0, to: 1200, offset: 120 },
  ],
  left: [
    { from: 0, to: 450, offset: 60 },
    { from: 450, to: 800, offset: 60 },
    { from: 0, to: 800, offset: 120 },
  ],
};

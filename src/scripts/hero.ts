// secuencia del hero: el dibujo se traza con css al cargar; el scroll inclina la cámara y levanta los muros.
// sin preferencia de movimiento reducido. en escritorio la sección se fija mientras dura la transición.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const hero = document.querySelector<HTMLElement>('[data-hero]');
const plane = document.querySelector<HTMLElement>('[data-plane]');
const caption = document.querySelector<HTMLElement>('[data-stage-caption]');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function finishDrawing() {
  plane?.querySelectorAll<SVGElement>('.d, .fade, .fade-fill').forEach((element) => {
    element.style.animation = 'none';
    element.style.strokeDashoffset = '0';
    element.style.opacity = '1';
  });
}

function setupScroll() {
  if (!hero || !plane || reduceMotion) return;

  const media = gsap.matchMedia();

  const build = (pin: boolean) => {
    let drawingDone = false;
    const timeline = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: pin ? hero : plane,
        start: pin ? 'top top' : 'top 65%',
        end: pin ? '+=110%' : 'bottom 5%',
        scrub: 0.6,
        pin,
        anticipatePin: 1,
        onUpdate: (self) => {
          // si el usuario baja antes de que termine el trazo, se completa para no mezclar fases
          if (!drawingDone && self.progress > 0.01) {
            drawingDone = true;
            finishDrawing();
          }
          if (caption) caption.textContent = self.progress > 0.55 ? 'Volumen ilustrativo' : 'Planta ilustrativa';
          hero.toggleAttribute('data-moving', self.progress > 0.02);
        },
      },
    });

    timeline
      .to(plane, { '--labels': 0.15, duration: 0.3 }, 0)
      .to(plane, { '--tilt': '56deg', '--spin': '-34deg', '--zoom': pin ? 0.98 : 0.94, '--lift': '-4%', duration: 0.55, ease: 'power2.inOut' }, 0)
      .to(plane, { '--rise': 1, duration: 0.7, ease: 'power1.inOut' }, 0.3);

    return () => timeline.kill();
  };

  media.add('(min-width: 64rem)', () => build(true));
  media.add('(max-width: 63.99rem)', () => build(false));
}

// líneas guía que siguen al cursor con coordenadas reales de la planta, en metros
function setupCrosshair() {
  const stage = document.querySelector<HTMLElement>('[data-stage]');
  const crosshair = document.querySelector<HTMLElement>('[data-crosshair]');
  const label = document.querySelector<HTMLElement>('[data-crosshair-label]');
  const svg = document.querySelector<SVGSVGElement>('[data-plan]');
  if (!stage || !crosshair || !label || !svg || !hero) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

  const point = svg.createSVGPoint();

  stage.addEventListener('pointermove', (event) => {
    if (hero.hasAttribute('data-moving')) {
      crosshair.removeAttribute('data-active');
      return;
    }
    const box = stage.getBoundingClientRect();
    const x = event.clientX - box.left;
    const y = event.clientY - box.top;
    crosshair.style.setProperty('--cx', `${x}px`);
    crosshair.style.setProperty('--cy', `${y}px`);

    const matrix = svg.getScreenCTM();
    if (!matrix) return;
    point.x = event.clientX;
    point.y = event.clientY;
    const local = point.matrixTransform(matrix.inverse());
    const toMeters = (cm: number) => (cm / 100).toFixed(2).replace('.', ',');
    label.textContent = `X ${toMeters(local.x)}  Y ${toMeters(local.y)} m`;
    crosshair.setAttribute('data-active', '');
  });

  stage.addEventListener('pointerleave', () => crosshair.removeAttribute('data-active'));
}

setupScroll();
setupCrosshair();

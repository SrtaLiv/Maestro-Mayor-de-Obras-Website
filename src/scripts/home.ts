// interacciones de la home fuera del hero: vista previa de servicios, trazo del proceso y mapa diferido
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// la lámina de cada servicio sigue al cursor con un leve retardo
function setupServicePreview() {
  const list = document.querySelector<HTMLElement>('[data-services]');
  const preview = document.querySelector<HTMLElement>('[data-service-preview]');
  if (!list || !preview) return;
  if (!window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 64rem)').matches) return;

  const items = preview.querySelectorAll<HTMLElement>('[data-preview]');
  const target = { x: 0, y: 0 };
  const current = { x: 0, y: 0 };
  let frame = 0;

  const tick = () => {
    const ease = reduceMotion ? 1 : 0.16;
    current.x += (target.x - current.x) * ease;
    current.y += (target.y - current.y) * ease;
    preview.style.setProperty('--px', `${current.x}px`);
    preview.style.setProperty('--py', `${current.y}px`);
    frame = Math.abs(target.x - current.x) + Math.abs(target.y - current.y) > 0.5 ? requestAnimationFrame(tick) : 0;
  };

  list.querySelectorAll<HTMLElement>('[data-service]').forEach((row) => {
    row.addEventListener('pointerenter', () => {
      items.forEach((item) => item.toggleAttribute('data-current', item.dataset.preview === row.dataset.service));
      preview.setAttribute('data-active', '');
    });
  });

  list.addEventListener('pointermove', (event) => {
    const width = preview.offsetWidth;
    const height = preview.offsetHeight;
    target.x = Math.min(event.clientX + 32, window.innerWidth - width - 16);
    target.y = Math.min(Math.max(event.clientY - height / 2, 16), window.innerHeight - height - 16);
    if (!preview.hasAttribute('data-was-shown')) {
      current.x = target.x;
      current.y = target.y;
      preview.setAttribute('data-was-shown', '');
    }
    if (!frame) frame = requestAnimationFrame(tick);
  });

  list.addEventListener('pointerleave', () => {
    preview.removeAttribute('data-active');
    preview.removeAttribute('data-was-shown');
  });
}

// la línea de lápiz se dibuja a medida que se recorren las etapas
function setupProcessLine() {
  const steps = document.querySelector<HTMLElement>('[data-steps]');
  const line = document.querySelector<SVGPathElement>('[data-pencil]');
  if (!steps || !line) return;
  if (reduceMotion) {
    line.style.setProperty('--draw', '0');
    return;
  }

  line.style.setProperty('--draw', '1');
  gsap.to(line, {
    '--draw': 0,
    ease: 'none',
    scrollTrigger: { trigger: steps, start: 'top 70%', end: 'bottom 60%', scrub: 0.5 },
  });
}

// google maps se carga solo cuando la persona lo pide
function setupMap() {
  const map = document.querySelector<HTMLElement>('[data-map]');
  const button = map?.querySelector<HTMLButtonElement>('[data-map-load]');
  if (!map || !button || !map.dataset.src) return;

  button.addEventListener('click', () => {
    const iframe = document.createElement('iframe');
    iframe.src = map.dataset.src ?? '';
    iframe.title = 'Mapa de ubicación en Google Maps';
    iframe.loading = 'lazy';
    iframe.referrerPolicy = 'no-referrer-when-downgrade';
    map.append(iframe);
    iframe.focus();
  });
}

setupServicePreview();
setupProcessLine();
setupMap();

const root = document.documentElement;

function setupTheme() {
  const toggles = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]');
  const media = window.matchMedia('(prefers-color-scheme: dark)');

  const apply = (theme: 'light' | 'dark') => {
    root.dataset.theme = theme;
    toggles.forEach((button) => {
      button.setAttribute('aria-label', theme === 'dark' ? 'Activar modo claro' : 'Activar modo oscuro');
    });
  };

  apply(root.dataset.theme === 'dark' ? 'dark' : 'light');

  toggles.forEach((button) => {
    button.addEventListener('click', () => {
      const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      apply(next);
      try {
        localStorage.setItem('theme', next);
      } catch {
        // almacenamiento bloqueado: el cambio vale solo para esta visita
      }
    });
  });

  media.addEventListener('change', (event) => {
    let stored: string | null = null;
    try {
      stored = localStorage.getItem('theme');
    } catch {
      stored = null;
    }
    if (!stored) apply(event.matches ? 'dark' : 'light');
  });
}

function setupHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;

  const update = () => header.toggleAttribute('data-scrolled', window.scrollY > 24);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

function setupMobileMenu() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  const label = document.querySelector<HTMLElement>('[data-menu-label]');
  if (!header || !toggle || !menu || !label) return;

  const setOpen = (open: boolean) => {
    toggle.setAttribute('aria-expanded', String(open));
    label.textContent = open ? 'Cerrar menú' : 'Abrir menú';
    menu.hidden = !open;
    header.toggleAttribute('data-menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) menu.querySelector<HTMLAnchorElement>('a')?.focus();
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));

  menu.querySelectorAll('[data-menu-link]').forEach((link) => link.addEventListener('click', () => setOpen(false)));

  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || menu.hidden) return;
    setOpen(false);
    toggle.focus();
  });

  window.matchMedia('(min-width: 80rem)').addEventListener('change', (event) => {
    if (event.matches) setOpen(false);
  });
}

function setupReveal() {
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-in'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.05 },
  );

  items.forEach((item) => observer.observe(item));
}

// el botón flotante aparece cuando el cta principal deja de verse y se oculta en contacto y pie
function setupFloatingWhatsApp() {
  const button = document.querySelector<HTMLElement>('[data-floating-wa]');
  if (!button) return;

  if (!('IntersectionObserver' in window)) {
    button.setAttribute('data-visible', '');
    return;
  }

  const heroCta = document.querySelector('[data-hero-cta]');
  const endings = document.querySelectorAll('#contacto, footer');
  let pastHero = !heroCta;
  const visibleEndings = new Set<Element>();
  const update = () => button.toggleAttribute('data-visible', pastHero && visibleEndings.size === 0);

  if (heroCta) {
    new IntersectionObserver(([entry]) => {
      pastHero = !entry.isIntersecting && entry.boundingClientRect.top < 0;
      update();
    }).observe(heroCta);
  }

  const endObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) visibleEndings.add(entry.target);
      else visibleEndings.delete(entry.target);
    });
    update();
  });
  endings.forEach((element) => endObserver.observe(element));
  update();
}

setupTheme();
setupHeader();
setupMobileMenu();
setupReveal();
setupFloatingWhatsApp();

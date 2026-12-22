// galería accesible sobre <dialog> nativo: foco atrapado, escape para cerrar y retorno del foco al disparador
export function setupLightbox() {
  const dialog = document.querySelector<HTMLDialogElement>('[data-lightbox-dialog]');
  if (!dialog) return;

  const media = dialog.querySelector<HTMLElement>('[data-lightbox-media]');
  const caption = dialog.querySelector<HTMLElement>('[data-lightbox-caption]');
  const count = dialog.querySelector<HTMLElement>('[data-lightbox-count]');
  const link = dialog.querySelector<HTMLAnchorElement>('[data-lightbox-link]');
  const prev = dialog.querySelector<HTMLButtonElement>('[data-lightbox-prev]');
  const next = dialog.querySelector<HTMLButtonElement>('[data-lightbox-next]');
  const close = dialog.querySelector<HTMLButtonElement>('[data-lightbox-close]');
  if (!media || !caption || !count || !link || !prev || !next || !close) return;

  let items: HTMLElement[] = [];
  let index = 0;
  let opener: HTMLElement | null = null;

  const show = (target: number) => {
    if (!items.length) return;
    index = (target + items.length) % items.length;
    const item = items[index];
    const img = document.createElement('img');
    img.decoding = 'async';
    img.src = item.dataset.src ?? '';
    img.alt = item.dataset.alt ?? '';
    media.replaceChildren(img);
    caption.textContent = item.dataset.caption ?? '';
    count.textContent = `${index + 1} / ${items.length}`;
    const href = item.dataset.href;
    link.hidden = !href || href === window.location.pathname;
    if (href) link.href = href;
    prev.hidden = next.hidden = items.length < 2;
  };

  document.addEventListener('click', (event) => {
    const trigger = (event.target as Element | null)?.closest<HTMLElement>('[data-lightbox]');
    if (!trigger) return;
    event.preventDefault();
    items = Array.from(document.querySelectorAll<HTMLElement>(`[data-lightbox="${trigger.dataset.lightbox}"]`));
    opener = trigger;
    show(items.indexOf(trigger));
    dialog.showModal();
    close.focus();
  });

  prev.addEventListener('click', () => show(index - 1));
  next.addEventListener('click', () => show(index + 1));
  close.addEventListener('click', () => dialog.close());

  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') show(index - 1);
    if (event.key === 'ArrowRight') show(index + 1);
  });

  dialog.addEventListener('close', () => {
    media.replaceChildren();
    opener?.focus();
  });
}

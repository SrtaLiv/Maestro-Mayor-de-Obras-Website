// validación en el cliente + envío real al endpoint configurado.
// solo se confirma el envío si el servidor responde { ok: true }; cualquier otra respuesta es un error.
import { site, whatsappUrl } from '@/data/site';

type FieldName = 'nombre' | 'telefono' | 'email' | 'localidad' | 'tipo' | 'mensaje';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE = /^[+\d][\d\s().-]{5,}$/;

function validate(data: FormData): Partial<Record<FieldName, string>> {
  const value = (name: FieldName) => String(data.get(name) ?? '').trim();
  const errors: Partial<Record<FieldName, string>> = {};

  if (value('nombre').length < 3) errors.nombre = 'Escribí tu nombre y apellido.';

  const phone = value('telefono');
  if (!phone) errors.telefono = 'Dejame un teléfono para responderte.';
  else if (!PHONE.test(phone) || phone.replace(/\D/g, '').length < 6) errors.telefono = 'Revisá el número: solo dígitos, espacios o guiones.';

  const email = value('email');
  if (email && !EMAIL.test(email)) errors.email = 'El correo no parece válido. Revisalo o dejalo vacío.';

  if (!value('tipo')) errors.tipo = 'Elegí el tipo de proyecto.';

  const message = value('mensaje');
  if (message.length < 10) errors.mensaje = 'Contame un poco más sobre tu proyecto (mínimo 10 caracteres).';

  return errors;
}

export function setupContactForm() {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  if (!form) return;

  const status = form.querySelector<HTMLElement>('[data-form-status]');
  const submit = form.querySelector<HTMLButtonElement>('[data-submit]');
  const submitLabel = form.querySelector<HTMLElement>('[data-submit-label]');
  const start = form.querySelector<HTMLInputElement>('[data-form-start]');
  if (!status || !submit || !submitLabel || !start) return;

  start.value = String(Date.now());

  const showErrors = (errors: Partial<Record<FieldName, string>>) => {
    form.querySelectorAll<HTMLElement>('[data-error-for]').forEach((slot) => {
      const name = slot.dataset.errorFor as FieldName;
      const field = form.elements.namedItem(name) as HTMLInputElement | null;
      slot.textContent = errors[name] ?? '';
      field?.setAttribute('aria-invalid', errors[name] ? 'true' : 'false');
    });
  };

  const setStatus = (state: 'ok' | 'error', html: string) => {
    status.hidden = false;
    status.dataset.state = state;
    status.innerHTML = html;
  };

  // revalida un campo cuando el usuario lo corrige
  form.addEventListener('input', (event) => {
    const target = event.target as HTMLInputElement;
    if (target.getAttribute('aria-invalid') !== 'true') return;
    const errors = validate(new FormData(form));
    const slot = form.querySelector<HTMLElement>(`[data-error-for="${target.name}"]`);
    if (slot) slot.textContent = errors[target.name as FieldName] ?? '';
    target.setAttribute('aria-invalid', errors[target.name as FieldName] ? 'true' : 'false');
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    status.hidden = true;

    const data = new FormData(form);
    const errors = validate(data);
    showErrors(errors);

    const firstInvalid = Object.keys(errors)[0];
    if (firstInvalid) {
      (form.elements.namedItem(firstInvalid) as HTMLElement | null)?.focus();
      return;
    }

    submit.disabled = true;
    submit.setAttribute('aria-busy', 'true');
    submitLabel.textContent = 'Enviando…';

    try {
      const response = await fetch(site.formEndpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      const result = (await response.json().catch(() => null)) as { ok?: boolean; error?: string } | null;

      if (!response.ok || result?.ok !== true) {
        throw new Error(result?.error ?? 'respuesta inválida');
      }

      form.reset();
      start.value = String(Date.now());
      setStatus('ok', '<strong>¡Gracias! Recibí tu consulta.</strong> Te respondo a la brevedad por teléfono o correo.');
    } catch {
      const message = String(data.get('mensaje') ?? '').trim();
      const fallback = whatsappUrl(`Hola Marcelo, te escribo desde la web. ${message}`.slice(0, 900));
      setStatus(
        'error',
        `No pudimos enviar el formulario. Probá de nuevo en unos minutos o <a class="link-line" href="${fallback}" target="_blank" rel="noopener">mandame tu consulta por WhatsApp</a>.`,
      );
    } finally {
      submit.disabled = false;
      submit.removeAttribute('aria-busy');
      submitLabel.textContent = 'Enviar consulta';
    }
  });
}

import { expect, test, type Page } from '@playwright/test';

const pages = ['/', '/proyectos/', '/proyecto/1/', '/proyecto/33/'];

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('console', (message) => {
    if (message.type() === 'error') errors.push(message.text());
  });
  page.on('pageerror', (error) => errors.push(error.message));
  return errors;
}

async function fillValidForm(page: Page) {
  await page.fill('#nombre', 'Persona de prueba');
  await page.fill('#telefono', '2284 123456');
  await page.selectOption('#tipo', { index: 1 });
  await page.fill('#mensaje', 'Quiero consultar por una ampliación.');
}

test.describe('páginas', () => {
  for (const path of pages) {
    test(`${path} carga sin errores y con un solo h1`, async ({ page }) => {
      const errors = collectErrors(page);
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
      await expect(page.locator('script[type="application/ld+json"]').first()).toBeAttached();
      await page.waitForTimeout(500);
      expect(errors).toEqual([]);
    });
  }

  test('la página 404 existe', async ({ page }) => {
    const response = await page.goto('/404/');
    expect(response?.status()).toBeLessThan(500);
    await expect(page.locator('h1')).toBeVisible();
  });
});

test('todos los enlaces de WhatsApp usan el número central y un mensaje', async ({ page }) => {
  for (const path of ['/', '/proyectos/', '/proyecto/10/']) {
    await page.goto(path);
    const hrefs = await page.locator('a[href*="wa.me"]').evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''));
    expect(hrefs.length).toBeGreaterThan(0);
    for (const href of hrefs) {
      expect(href).toMatch(/^https:\/\/wa\.me\/5492284582635\?text=.+/);
    }
  }
});

test('el tema elegido se guarda al recargar', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  const html = page.locator('html');
  await expect(html).toHaveAttribute('data-theme', 'light');
  await page.locator('[data-theme-toggle]').first().click();
  await expect(html).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(html).toHaveAttribute('data-theme', 'dark');
});

test('respeta la preferencia del sistema sin elección guardada', async ({ page }) => {
  await page.emulateMedia({ colorScheme: 'dark' });
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('las preguntas frecuentes se abren y cierran', async ({ page }) => {
  await page.goto('/#preguntas');
  const item = page.locator('details.faq-item').first();
  await item.locator('summary').click();
  await expect(item).toHaveAttribute('open', '');
  await item.locator('summary').click();
  await expect(item).not.toHaveAttribute('open', '');
});

test('el visor de imágenes abre, navega y cierra con Escape', async ({ page }) => {
  await page.goto('/proyectos/');
  const opener = page.locator('[data-lightbox]').first();
  await opener.click();
  const dialog = page.locator('[data-lightbox-dialog]');
  await expect(dialog).toBeVisible();
  await expect(dialog.locator('[data-lightbox-media] img')).toHaveAttribute('alt', /.+/);
  const firstCaption = await dialog.locator('[data-lightbox-caption]').textContent();
  await page.keyboard.press('ArrowRight');
  await expect(dialog.locator('[data-lightbox-caption]')).not.toHaveText(firstCaption ?? '');
  await page.keyboard.press('Escape');
  await expect(dialog).toBeHidden();
  await expect(opener).toBeFocused();
});

test('el filtro del archivo muestra solo la categoría elegida', async ({ page }) => {
  await page.goto('/proyectos/');
  await page.getByRole('button', { name: 'Viviendas', exact: true }).click();
  const visible = page.locator('[data-archive] > [data-category]:visible');
  const count = await visible.count();
  expect(count).toBeGreaterThan(0);
  for (const category of await visible.evaluateAll((items) => items.map((item) => item.getAttribute('data-category')))) {
    expect(category).toBe('Viviendas');
  }
  await expect(page.locator('[data-filter-count]')).toHaveText(`${count} proyectos`);
});

test('el menú móvil abre y cierra con Escape', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const toggle = page.locator('[data-menu-toggle]');
  await toggle.click();
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(page.locator('#menu-movil')).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(page.locator('#menu-movil')).toBeHidden();
});

test.describe('formulario de contacto', () => {
  test('marca los campos obligatorios vacíos', async ({ page }) => {
    await page.goto('/#contacto');
    await page.locator('[data-submit]').click();
    await expect(page.locator('#nombre-error')).not.toBeEmpty();
    await expect(page.locator('#telefono-error')).not.toBeEmpty();
    await expect(page.locator('#tipo-error')).not.toBeEmpty();
    await expect(page.locator('#mensaje-error')).not.toBeEmpty();
    await expect(page.locator('#nombre')).toHaveAttribute('aria-invalid', 'true');
    await expect(page.locator('#nombre')).toBeFocused();
  });

  test('rechaza un correo mal escrito', async ({ page }) => {
    await page.goto('/#contacto');
    await fillValidForm(page);
    await page.fill('#email', 'correo@mal');
    await page.locator('[data-submit]').click();
    await expect(page.locator('#email-error')).not.toBeEmpty();
  });

  test('si el servidor falla muestra error y nunca un envío exitoso', async ({ page }) => {
    await page.route('**/api/contacto.php', (route) => route.fulfill({ status: 500, body: 'error' }));
    await page.goto('/#contacto');
    await fillValidForm(page);
    await page.locator('[data-submit]').click();
    const status = page.locator('[data-form-status]');
    await expect(status).toHaveAttribute('data-state', 'error');
    await expect(status).not.toContainText('Gracias');
    await expect(status.locator('a[href*="wa.me"]')).toBeVisible();
  });

  test('una respuesta 200 sin ok:true también es un error', async ({ page }) => {
    await page.route('**/api/contacto.php', (route) => route.fulfill({ status: 200, body: '<html></html>' }));
    await page.goto('/#contacto');
    await fillValidForm(page);
    await page.locator('[data-submit]').click();
    await expect(page.locator('[data-form-status]')).toHaveAttribute('data-state', 'error');
  });

  test('confirma solo cuando el servidor responde ok:true', async ({ page }) => {
    await page.route('**/api/contacto.php', (route) =>
      route.fulfill({ status: 200, contentType: 'application/json', body: JSON.stringify({ ok: true }) }),
    );
    await page.goto('/#contacto');
    await fillValidForm(page);
    await page.locator('[data-submit]').click();
    const status = page.locator('[data-form-status]');
    await expect(status).toHaveAttribute('data-state', 'ok');
    await expect(status).toContainText('Gracias');
    await expect(page.locator('#nombre')).toHaveValue('');
  });
});

test('con movimiento reducido el plano se ve completo y sin animación', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const wall = page.locator('.hero svg path, .hero svg rect').first();
  await expect(wall).toBeVisible();
  const dash = await page.locator('.hero svg [pathLength]').first().evaluate((element) => getComputedStyle(element).strokeDashoffset);
  expect(['0', '0px']).toContain(dash);
});

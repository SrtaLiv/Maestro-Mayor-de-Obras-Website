// genera capturas de referencia en screenshots/ para cada ancho y tema.
// la página completa se toma con movimiento reducido para que todo el contenido quede visible.
import { test } from '@playwright/test';

const widths = [375, 390, 768, 1024, 1440, 1920];
const themes = ['light', 'dark'] as const;
const routes = [
  { name: 'inicio', path: '/' },
  { name: 'proyectos', path: '/proyectos/' },
  { name: 'ficha', path: '/proyecto/10/' },
];

for (const width of widths) {
  for (const theme of themes) {
    test(`capturas ${width}px ${theme}`, async ({ page }) => {
      test.setTimeout(120_000);
      const height = width < 768 ? 844 : width < 1440 ? 1024 : 1000;
      await page.setViewportSize({ width, height });

      await page.emulateMedia({ colorScheme: theme, reducedMotion: 'no-preference' });
      await page.goto('/');
      await page.waitForTimeout(4500);
      await page.screenshot({ path: `screenshots/${width}-${theme}-hero.png` });

      await page.emulateMedia({ colorScheme: theme, reducedMotion: 'reduce' });
      for (const route of routes) {
        await page.goto(route.path);
        // recorre la página para que carguen las imágenes diferidas
        await page.evaluate(async () => {
          for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight / 2) {
            window.scrollTo(0, y);
            await new Promise((resolve) => setTimeout(resolve, 120));
          }
          window.scrollTo(0, 0);
        });
        await page.waitForLoadState('networkidle');
        await page.screenshot({ path: `screenshots/${width}-${theme}-${route.name}.jpg`, fullPage: true, type: 'jpeg', quality: 70 });
      }
    });
  }
}

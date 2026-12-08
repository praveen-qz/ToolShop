import { test, expect, productNames } from '../helpers/app';

test('Filtering by the Hammer category shows only hammers', { tag: ['@regression', '@catalog'] }, async ({ page }) => {
  await page.goto('/');
  await expect(productNames(page).first()).toBeVisible();
  await page.getByLabel('Hammer', { exact: true }).check();
  await expect
    .poll(async () => {
      const names = await productNames(page).allTextContents();
      return names.length > 0 && names.every((n) => /hammer/i.test(n));
    })
    .toBe(true);
});

import { test, expect, productNames } from '../helpers/app';

test('Products can be sorted by name, Z to A', { tag: ['@regression', '@catalog'] }, async ({ page }) => {
  await page.goto('/');
  await expect(productNames(page).first()).toBeVisible();
  await page.getByTestId('sort').selectOption('name,desc');
  await expect
    .poll(async () => {
      const names = (await productNames(page).allTextContents()).map((n) => n.trim());
      const sorted = [...names].sort((a, b) => b.localeCompare(a));
      return names.length > 1 && names.join('|') === sorted.join('|');
    })
    .toBe(true);
});

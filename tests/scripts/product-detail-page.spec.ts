// Case: tests/cases/product-detail-page.md
import { test, expect, openProduct } from '../helpers/app';

test('Product page shows name, price, description and cart controls', { tag: ['@smoke', '@product'] }, async ({ page }) => {
  await openProduct(page, 'Combination Pliers');
  await expect(page.getByTestId('unit-price')).toHaveText(/\d+\.\d{2}/);
  await expect(page.getByTestId('product-description')).not.toBeEmpty();
  await expect(page.getByTestId('quantity')).toHaveValue('1');
  await expect(page.getByTestId('add-to-cart')).toBeEnabled();
  await expect(page.getByTestId('add-to-favorites')).toBeVisible();
});

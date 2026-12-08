import { test, expect, openProduct } from '../helpers/app';

test('Quantity buttons change the amount on the product page', { tag: ['@regression', '@product'] }, async ({ page }) => {
  await openProduct(page, 'Combination Pliers');
  const quantity = page.getByTestId('quantity');
  await expect(quantity).toHaveValue('1');

  await page.getByTestId('increase-quantity').click();
  await page.getByTestId('increase-quantity').click();
  await expect(quantity).toHaveValue('3');

  await page.getByTestId('decrease-quantity').click();
  await expect(quantity).toHaveValue('2');
});

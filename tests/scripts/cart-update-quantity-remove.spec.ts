// Case: tests/cases/cart-update-quantity-remove.md
import { test, expect, addToCart, price } from '../helpers/app';

test('Cart quantity can be changed and an item removed', { tag: ['@regression', '@cart'] }, async ({ page }) => {
  await addToCart(page, 'Combination Pliers');
  await page.getByTestId('nav-cart').click();
  await expect(page).toHaveURL(/\/checkout$/);

  const line = page.locator('tr').filter({ hasText: 'Combination Pliers' });
  await expect(line.getByTestId('product-quantity')).toHaveValue('1');
  const unit = price(await line.getByTestId('product-price').textContent());

  await line.getByTestId('product-quantity').fill('3');
  await line.getByTestId('product-quantity').press('Tab');
  await expect(line.getByTestId('line-price')).toContainText((unit * 3).toFixed(2));

  await line.locator('.btn-danger').click();
  await expect(page.getByText('The cart is empty. Nothing to display.')).toBeVisible();
});

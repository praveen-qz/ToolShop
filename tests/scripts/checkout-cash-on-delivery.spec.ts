// Case: tests/cases/checkout-cash-on-delivery.md
import { test, expect, signIn, addToCart } from '../helpers/app';

test('Signed-in customer can place an order paying cash on delivery', { tag: ['@smoke', '@checkout'] }, async ({ page }) => {
  await signIn(page);
  await addToCart(page, 'Combination Pliers');
  await page.getByTestId('nav-cart').click();

  await page.getByTestId('proceed-1').click();
  await expect(page.getByText(/you are already logged in/i)).toBeVisible();
  await page.getByTestId('proceed-2').click();

  // The saved profile may not have every address field, so fill any that are empty.
  const address = { street: 'Test Street 98', city: 'Vienna', state: 'Vienna', country: 'Austria', postal_code: '1010' };
  for (const [id, value] of Object.entries(address)) {
    const input = page.getByTestId(id);
    if (!(await input.inputValue())) await input.fill(value);
  }
  await page.getByTestId('proceed-3').click();

  await page.getByTestId('payment-method').selectOption('cash-on-delivery');
  await page.getByTestId('finish').click();
  await expect(page.getByText('Payment was successful')).toBeVisible();
  await page.getByTestId('finish').click();
  await expect(page.getByText(/Thanks for your order! Your invoice number is INV-/)).toBeVisible();
});

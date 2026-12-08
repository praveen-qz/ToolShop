// Case: tests/cases/contact-required-fields.md
import { test, expect } from '../helpers/app';

test('Contact form flags required fields', { tag: ['@regression', '@contact'] }, async ({ page }) => {
  await page.goto('/contact');
  await page.getByTestId('contact-submit').click();
  for (const field of ['first-name', 'last-name', 'email', 'subject', 'message']) {
    await expect(page.getByTestId(`${field}-error`)).toContainText(/required/i);
  }
});

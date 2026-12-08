import { test, expect } from '../helpers/app';

test('Contact form rejects a message shorter than 50 characters', { tag: ['@regression', '@contact'] }, async ({ page }) => {
  await page.goto('/contact');
  await page.getByTestId('first-name').fill('Qa');
  await page.getByTestId('last-name').fill('Tester');
  await page.getByTestId('email').fill('qa.tester@example.com');
  await page.getByTestId('subject').selectOption({ index: 1 });
  await page.getByTestId('message').fill('Too short.');
  await page.getByTestId('contact-submit').click();
  await expect(page.getByTestId('message-error')).toContainText('Message must be minimal 50 characters');
});

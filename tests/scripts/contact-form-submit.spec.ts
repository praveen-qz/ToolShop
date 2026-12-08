import { test, expect, unique } from '../helpers/app';

test('A guest can send a message through the contact form', { tag: ['@smoke', '@contact'] }, async ({ page }) => {
  await page.goto('/contact');
  await page.getByTestId('first-name').fill('Qa');
  await page.getByTestId('last-name').fill(`Tester${unique()}`);
  await page.getByTestId('email').fill('qa.tester@example.com');
  await page.getByTestId('subject').selectOption({ index: 1 });
  await page.getByTestId('message').fill('This message was sent by an automated test and needs no reply, thank you.');
  await page.getByTestId('contact-submit').click();
  await expect(page.getByText('Thanks for your message! We will contact you shortly.')).toBeVisible();
});

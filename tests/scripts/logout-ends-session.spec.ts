// Case: tests/cases/logout-ends-session.md
import { test, expect, signIn, signOut } from '../helpers/app';

test('Signing out ends the session', { tag: ['@smoke', '@auth'] }, async ({ page }) => {
  await signIn(page);
  await signOut(page);
  await page.goto('/account');
  await expect(page).toHaveURL(/\/auth\/login$/);
});

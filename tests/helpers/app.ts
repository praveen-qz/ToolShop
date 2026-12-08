import { test as base, expect, type Page } from '@playwright/test';

export { expect };

// The demo accounts are listed on the public login page.
export const CUSTOMER = {
  email: process.env.TOOLSHOP_CUSTOMER_EMAIL ?? 'customer@practicesoftwaretesting.com',
  password: process.env.TOOLSHOP_CUSTOMER_PASSWORD ?? 'welcome01',
  name: 'Jane Doe',
};
export const ADMIN = {
  email: process.env.TOOLSHOP_ADMIN_EMAIL ?? 'admin@practicesoftwaretesting.com',
  password: process.env.TOOLSHOP_ADMIN_PASSWORD ?? 'welcome01',
};

type Cleanup = () => Promise<void>;

/**
 * Other people use the demo too, so scripts undo what they change. Register the undo step
 * before making the change: it runs even if the test fails, and must cope with nothing to undo.
 */
export const test = base.extend<{ cleanup: (task: Cleanup) => void }>({
  cleanup: async ({ page: _page }, use) => {
    const tasks: Cleanup[] = [];
    await use((task) => tasks.push(task));
    for (const task of tasks.reverse()) await task();
  },
});

/** A short value that keeps this run's records apart from everyone else's. */
export const unique = () => `${Date.now().toString().slice(-7)}${Math.floor(Math.random() * 90 + 10)}`;

export async function submitLogin(page: Page, email: string, password: string) {
  await page.getByTestId('email').fill(email);
  await page.getByTestId('password').fill(password);
  await page.getByTestId('login-submit').click();
}

export async function signIn(page: Page, user: { email: string; password: string } = CUSTOMER) {
  await page.goto('/auth/login');
  await submitLogin(page, user.email, user.password);
  await expect(page).toHaveURL(user === ADMIN ? /\/admin\/dashboard/ : /\/account$/);
}

export async function signOut(page: Page) {
  await page.getByTestId('nav-menu').click();
  await page.getByTestId('nav-sign-out').click();
  await expect(page.getByTestId('nav-sign-in')).toBeVisible();
}

export async function expectToast(page: Page, message: string | RegExp) {
  await expect(page.getByRole('alert').filter({ hasText: message }).first()).toBeVisible();
}

/** Product names currently shown in the grid on the home, search or category page. */
export const productNames = (page: Page) => page.getByTestId('product-name');

/** Runs a search from the home page and resolves once the results reflect it. */
export async function search(page: Page, query: string) {
  await page.goto('/');
  await expect(productNames(page).first()).toBeVisible();
  await page.getByTestId('search-query').fill(query);
  await page.getByTestId('search-submit').click();
  await expect(page.getByTestId('search-caption')).toContainText(query);
}

/** Opens a product's page by clicking its card on the home page grid. */
export async function openProduct(page: Page, name: string) {
  await search(page, name);
  await productNames(page).filter({ hasText: name }).first().click();
  await expect(page).toHaveURL(/\/product\//);
  await expect(page.getByTestId('product-name')).toHaveText(name);
}

export async function addToCart(page: Page, name: string) {
  await openProduct(page, name);
  await page.getByTestId('add-to-cart').click();
  await expectToast(page, 'Product added to shopping cart');
}

/** Turns a price such as "$14.15" into 14.15. */
export const price = (text: string | null) => Number((text ?? '').replace(/[^\d.]/g, ''));

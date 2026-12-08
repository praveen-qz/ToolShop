// Case: tests/cases/product-search-no-results.md
import { test, expect, search, productNames } from '../helpers/app';

test('Search with no match shows an empty-state message', { tag: ['@regression', '@search'] }, async ({ page }) => {
  await search(page, 'zzqx-no-such-tool');
  await expect(page.getByText('There are no products found.')).toBeVisible();
  await expect(productNames(page)).toHaveCount(0);
});

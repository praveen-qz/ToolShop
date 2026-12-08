// Case: tests/cases/product-search-results.md
import { test, expect, search, productNames } from '../helpers/app';

test('Search lists only matching products', { tag: ['@smoke', '@search'] }, async ({ page }) => {
  await search(page, 'Pliers');
  // The grid updates just after the caption, so poll until every card matches.
  await expect
    .poll(async () => {
      const names = await productNames(page).allTextContents();
      return names.length > 0 && names.every((n) => /pliers/i.test(n));
    })
    .toBe(true);
});

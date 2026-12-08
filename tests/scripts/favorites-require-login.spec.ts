import { test, openProduct, expectToast } from '../helpers/app';

test('A guest cannot add a product to favourites', { tag: ['@regression', '@product'] }, async ({ page }) => {
  await openProduct(page, 'Combination Pliers');
  await page.getByTestId('add-to-favorites').click();
  await expectToast(page, /Unauthorized, can not add product to your favorite list/);
});

import { test, expect } from '../../fixtures/advertisements.fixture.js';
import { FavoritesPage } from '../../pages/favoritesPage.js';

test('у гостя избранное изначально пустое', async ({ page }) => {
  const favoritesPage = new FavoritesPage(page);

  await favoritesPage.open();

  await expect(favoritesPage.heading).toBeVisible();
  await expect(favoritesPage.emptyMessage).toBeVisible();
  await expect(favoritesPage.cards).toHaveCount(0);
});
import { test, expect } from '../../fixtures/advertisements.fixture.js';
import { MainPage } from '../../pages/mainPage.js';
import { FavoritesPage } from '../../pages/favoritesPage.js';

test('поиск без совпадений не удаляет объявления из избранного', async ({
  page,
  twoAdvertisements,
}) => {
  const mainPage = new MainPage(page);
  const favoritesPage = new FavoritesPage(page);

  await mainPage.open();

  for (const advertisement of twoAdvertisements) {
    await mainPage.search(advertisement.title);

    const card = mainPage.card(advertisement.id);

    await card.toggleFavorite();
    await expect(card.favoriteButton).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  }

  await favoritesPage.open();
  await expect(favoritesPage.cards).toHaveCount(2);

  await favoritesPage.search('несуществующееслово');

  await expect(favoritesPage.emptyMessage).toBeVisible();
  await expect(favoritesPage.cards).toHaveCount(0);

  await favoritesPage.search('');

  await expect(favoritesPage.cards).toHaveCount(2);
  await expect(favoritesPage.emptyMessage).not.toBeVisible();

  for (const advertisement of twoAdvertisements) {
    const card = favoritesPage.card(advertisement.id);

    await expect(card.root).toBeVisible();
    await expect(card.title).toHaveText(advertisement.title);
    await expect(card.favoriteButton).toHaveAttribute(
      'aria-pressed',
      'true'
    );
  }
});
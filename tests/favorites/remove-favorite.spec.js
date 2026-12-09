import { test, expect } from '../../fixtures/advertisements.fixture.js';
import { MainPage } from '../../pages/mainPage.js';
import { FavoritesPage } from '../../pages/favoritesPage.js';

test('гость удаляет объявление из избранного', async ({
  page,
  advertisement,
}) => {
  const mainPage = new MainPage(page);
  const favoritesPage = new FavoritesPage(page);

  await mainPage.open();
  await mainPage.search(advertisement.title);

  const catalogCard = mainPage.card(advertisement.id);

  await catalogCard.toggleFavorite();
  await expect(catalogCard.favoriteButton).toHaveAttribute(
    'aria-pressed',
    'true'
  );

  await favoritesPage.open();

  const favoriteCard = favoritesPage.card(advertisement.id);

  await expect(favoriteCard.root).toBeVisible();
  await favoriteCard.toggleFavorite();

  await expect(favoritesPage.cards).toHaveCount(0);
  await expect(favoritesPage.emptyMessage).toBeVisible();

  await mainPage.open();
  await mainPage.search(advertisement.title);

  await expect(catalogCard.root).toBeVisible();
  await expect(catalogCard.favoriteButton).toHaveAttribute(
    'aria-pressed',
    'false'
  );
});
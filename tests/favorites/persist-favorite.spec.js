import { test, expect } from '../../fixtures/advertisements.fixture.js';
import { MainPage } from '../../pages/mainPage.js';
import { FavoritesPage } from '../../pages/favoritesPage.js';

test('избранное гостя сохраняется после обновления страницы', async ({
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

  await favoritesPage.reload();

  await expect(favoritesPage.cards).toHaveCount(1);
  await expect(favoriteCard.root).toBeVisible();
  await expect(favoriteCard.title).toHaveText(advertisement.title);
  await expect(favoriteCard.favoriteButton).toHaveAttribute(
    'aria-pressed',
    'true'
  );
});
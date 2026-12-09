import { test, expect } from '../../fixtures/advertisements.fixture.js';
import { MainPage } from '../../pages/mainPage.js';
import { FavoritesPage } from '../../pages/favoritesPage.js';

test('гость добавляет объявление в избранное из каталога', async ({
  page,
  advertisement,
}) => {
  const mainPage = new MainPage(page);
  const favoritesPage = new FavoritesPage(page);

  await mainPage.open();
  await expect(mainPage.loginButton).toBeVisible();

  await mainPage.search(advertisement.title);

  const catalogCard = mainPage.card(advertisement.id);

  await expect(catalogCard.title).toHaveText(advertisement.title);
  await expect(catalogCard.favoriteButton).toHaveAttribute(
    'aria-pressed',
    'false'
  );

  await catalogCard.toggleFavorite();

  await expect(catalogCard.favoriteButton).toHaveAttribute(
    'aria-pressed',
    'true'
  );

  await favoritesPage.open();

  const favoriteCard = favoritesPage.card(advertisement.id);

  await expect(favoritesPage.cards).toHaveCount(1);
  await expect(favoriteCard.root).toBeVisible();
  await expect(favoriteCard.title).toHaveText(advertisement.title);
  await expect(favoriteCard.link).toHaveAttribute(
    'href',
    `/advertisements/${advertisement.id}`
  );
  await expect(favoriteCard.favoriteButton).toHaveAttribute(
    'aria-pressed',
    'true'
  );
});
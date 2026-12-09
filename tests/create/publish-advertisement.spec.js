import { test, expect } from '../../fixtures/create.fixture.js';
import { CreateAdvertisementPage } from '../../pages/createAdvertisementPage.js';
import { MainPage } from '../../pages/mainPage.js';
import { ProfilePage } from '../../pages/profilePage.js';
import { MyAdvertisementsPage } from '../../pages/myAdvertisementsPage.js';
import { AdvertisementDetailsPage } from '../../pages/advertisementDetailsPage.js';

test('опубликованное объявление отображается в профиле, поиске и карточке', async ({
  authedPage,
  advertisementData,
  creationTracker,
}) => {
  const data = advertisementData;

  const createPage = new CreateAdvertisementPage(authedPage);
  const mainPage = new MainPage(authedPage);
  const profilePage = new ProfilePage(authedPage);
  const myAdsPage = new MyAdvertisementsPage(authedPage);
  const detailsPage = new AdvertisementDetailsPage(authedPage);

  // Публикуем через форму.
  await createPage.open();
  await createPage.fill(data);
  await expect(createPage.photoPreviews).toHaveCount(1);

  await createPage.submit();

  const id = await creationTracker.createdId();

  // Проверяем объявление в разделе профиля.
  await mainPage.open();
  await mainPage.openProfile();
  await expect(profilePage.email).toBeVisible();

  await profilePage.openMyAdvertisements();

  await expect(authedPage).toHaveURL(
    /\/my\/advertisements\/?(?:\?.*)?$/
  );
  await expect(
    myAdsPage.advertisementTitle(data.title)
  ).toBeVisible();

  // Ищем полное название в каталоге.
  await mainPage.open();
  await mainPage.search(data.title);

  await expect(mainPage.cards).toHaveCount(1);

  const catalogCard = mainPage.card(id);

  await expect(catalogCard.root).toBeVisible();
  await expect(catalogCard.title).toHaveText(data.title);

  // Открываем карточку из результатов поиска.
  await catalogCard.open();

  await expect(authedPage).toHaveURL(
    new RegExp(`/advertisements/${id}/?$`)
  );
  await expect(detailsPage.title).toHaveText(data.title);
  await expect(detailsPage.description).toHaveText(
    data.description
  );

  const expectedPrice =
    `${new Intl.NumberFormat('ru-RU').format(data.price)} ₽`;

  await expect(detailsPage.price).toHaveText(expectedPrice);
  await expect(detailsPage.quantity).toHaveText(
    `В наличии ${data.quantity} шт.`
  );

  await expect(detailsPage.photo).toBeVisible();
  await expect(detailsPage.photo).toHaveAttribute(
    'alt',
    `${data.title} - фото 1`
  );
  await expect(detailsPage.photo).toHaveJSProperty(
    'complete',
    true
  );
  await expect(detailsPage.photo).not.toHaveJSProperty(
    'naturalWidth',
    0
  );
});
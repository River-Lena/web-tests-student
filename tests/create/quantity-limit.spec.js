import { test, expect } from '../../fixtures/create.fixture.js';
import { CreateAdvertisementPage } from '../../pages/createAdvertisementPage.js';

test('количество выше лимита блокирует публикацию и сохраняет поля формы', async ({
  authedPage,
  advertisementData,
  creationTracker,
}) => {
  const createPage = new CreateAdvertisementPage(authedPage);

  const data = {
    ...advertisementData,
    quantity: 101,
  };

  await createPage.open();
  await createPage.fill(data);

  await expect(createPage.photoPreviews).toHaveCount(1);

  await createPage.submit();

  await expect(createPage.quantityError).toBeVisible();
  await expect(createPage.form).toBeVisible();

  await expect(createPage.titleInput).toHaveValue(data.title);
  await expect(createPage.descriptionInput).toHaveValue(
    data.description
  );
  await expect(createPage.priceInput).toHaveValue(
    String(data.price)
  );
  await expect(createPage.quantityInput).toHaveValue(
    String(data.quantity)
  );

  await expect(createPage.photoPreviews).toHaveCount(1);
  await expect(createPage.photoPreviews).toBeVisible();

  expect(
    creationTracker.requestCount,
    'При ошибке количества запрос создания не должен отправляться'
  ).toBe(0);
});
import { test, expect } from '../../fixtures/auth.fixture.js';
import { CreateAdvertisementPage } from '../../pages/createAdvertisementPage.js';

test('пустая форма объявления показывает ошибки обязательных полей', async ({
  authedPage,
}) => {
  const createPage = new CreateAdvertisementPage(authedPage);

  await createPage.open();
  await createPage.submit();

  await expect(authedPage).toHaveURL(
    /\/advertisements\/create\/?$/
  );
  await expect(createPage.submitButton).toBeVisible();

  await expect(createPage.titleError).toBeVisible();
  await expect(createPage.descriptionError).toBeVisible();
  await expect(createPage.photoError).toBeVisible();
});
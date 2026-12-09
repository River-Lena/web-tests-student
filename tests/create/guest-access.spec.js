import { test, expect } from '../../fixtures/auth.fixture.js';
import { CreateAdvertisementPage } from '../../pages/createAdvertisementPage.js';
import { LoginPage } from '../../pages/loginPage.js';

test('гость перенаправляется на страницу входа при открытии формы объявления', async ({
  page,
}) => {
  const createPage = new CreateAdvertisementPage(page);
  const loginPage = new LoginPage(page);

  await createPage.open();

  await expect(page).toHaveURL(
    /\/auth\/login\/?(?:\?.*)?$/
  );
  await expect(loginPage.heading).toBeVisible();
});
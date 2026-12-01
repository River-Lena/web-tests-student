import { test, expect } from '../../fixtures/auth.fixture.js';
import { MainPage } from '../../pages/mainPage.js';
import { LoginPopupPage } from '../../pages/loginPopupPage.js';
import { ProfilePage } from '../../pages/profilePage.js';
import { loadCredentials } from '../../configs/environment.js';

test('пустая форма показывает ошибки email и пароля', async ({ page }) => {
  // Arrange — подготовка
  const mainPage = new MainPage(page);
  const loginPopup = new LoginPopupPage(page);

  await mainPage.open();
  await mainPage.openLogin();

  // Act — действие
  await loginPopup.submit();

  // Assert — проверка результата
  await expect(loginPopup.emailError).toHaveText('Email обязателен');
  await expect(loginPopup.passwordError).toHaveText('Пароль обязателен');
});

test('вход через API позволяет открыть профиль своего аккаунта', async ({
  authedPage,
}) => {
  // Arrange — авторизация подготовлена фикстурой
  const mainPage = new MainPage(authedPage);
  const profilePage = new ProfilePage(authedPage);
  const { email } = loadCredentials();

  await mainPage.open();

  // Act — действие
  await mainPage.openProfile();

  // Assert — проверка результата
  await expect(authedPage).toHaveURL(/\/my\/profile\/?$/);
  await expect(profilePage.email).toBeVisible();
  await expect(profilePage.email).toHaveText(email);
});
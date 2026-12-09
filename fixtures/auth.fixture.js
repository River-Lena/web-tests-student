import { test as base, expect } from '@playwright/test';
import { login, applyAuthToLocalStorage } from '../helpers/auth.js';
import { loadCredentials } from '../configs/environment.js';

export const test = base.extend({
  auth: async ({ request }, use) => {
    const auth = await login(request, loadCredentials());

    if (!auth.token || !auth.user?.id) {
      throw new Error(
        'В ответе авторизации отсутствуют токен или ID пользователя'
      );
    }

    await use(auth);
  },

  authedPage: async ({ auth, page }, use) => {
    await applyAuthToLocalStorage(page, auth);
    await use(page);
  },
});

export { expect };
import { randomUUID } from 'node:crypto';
import { test as base, expect } from './auth.fixture.js';
import { login } from '../helpers/auth.js';
import { loadCredentials } from '../configs/environment.js';
import {
  createAdvertisement,
  deleteOwnAdvertisement,
} from '../helpers/advertisements.js';

export const test = base.extend({
  testAds: async ({ request }, use) => {
    const auth = await login(request, loadCredentials());

    if (!auth.token || !auth.user?.id) {
      throw new Error(
        'В ответе авторизации отсутствуют токен или ID пользователя'
      );
    }

    const createdIds = new Set();

    try {
      await use({
        create: async (overrides = {}) => {
          const data = {
            title: `E2E ${randomUUID()}`,
            description: 'Объявление для автоматизированного теста',
            price: 1000,
            quantity: 1,
            ...overrides,
          };

          const advertisement = await createAdvertisement(
            request,
            auth.token,
            data
          );

          if (!advertisement.id) {
            throw new Error(
              'API не вернул ID созданного объявления'
            );
          }

          createdIds.add(advertisement.id);

          return advertisement;
        },
      });
    } finally {
      const errors = [];

      for (const id of createdIds) {
        try {
          await deleteOwnAdvertisement(
            request,
            auth.token,
            id,
            auth.user.id
          );
        } catch (error) {
          errors.push(error);
        }
      }

      if (errors.length > 0) {
        throw new AggregateError(
          errors,
          'Не удалось очистить все тестовые объявления'
        );
      }
    }
  },

  advertisement: async ({ testAds }, use) => {
    const advertisement = await testAds.create();
    await use(advertisement);
  },

  twoAdvertisements: async ({ testAds }, use) => {
    const first = await testAds.create();
    const second = await testAds.create();

    await use([first, second]);
  },
});

export { expect };
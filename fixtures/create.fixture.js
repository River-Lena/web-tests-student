import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { test as base, expect } from './auth.fixture.js';
import { deleteOwnAdvertisement } from '../helpers/advertisements.js';

export const test = base.extend({
  advertisementData: async ({}, use) => {
    await use({
      title: `E2E ${randomUUID()}`,
      description: 'Описание учебного объявления для UI-теста',
      price: 1500,
      quantity: 3,
      photoPath: fileURLToPath(
        new URL('../assets/test-photo.png', import.meta.url)
      ),
    });
  },

  creationTracker: [
    async ({ page, request, auth }, use) => {
      const createdIds = new Set();
      const pending = [];
      const errors = [];

      const capture = async (browserRequest) => {
        const response = await browserRequest.response();

        if (!response) {
          throw new Error('Запрос создания завершился без ответа');
        }

        if (response.status() !== 201) {
          throw new Error(
            `При создании ожидался статус 201, ` +
            `получен ${response.status()}. ` +
            `Ответ: ${await response.text()}`
          );
        }

        const advertisement = await response.json();

        if (!advertisement.id) {
          throw new Error('В ответе создания отсутствует ID объявления');
        }

        createdIds.add(advertisement.id);
      };

      const onRequest = (browserRequest) => {
        const path = new URL(browserRequest.url())
          .pathname.replace(/\/$/, '');

        if (
          browserRequest.method() !== 'POST' ||
          path !== '/api/v1/advertisement'
        ) {
          return;
        }

        const task = capture(browserRequest).catch((error) => {
          errors.push(error);
        });

        pending.push(task);
      };

      async function waitForPending() {
        for (const task of pending) {
          await task;
        }
      }

      page.on('request', onRequest);

      try {
        await use({
          get requestCount() {
            return pending.length;
          },

          async createdId() {
            await expect.poll(() => pending.length, {
              message: 'Ожидался один POST-запрос создания объявления',
            }).toBe(1);

            await waitForPending();

            if (errors.length > 0) {
              throw errors[0];
            }

            return [...createdIds][0];
          },
        });
      } finally {
        await waitForPending();
        page.off('request', onRequest);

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
            'Ошибки отслеживания или очистки объявлений'
          );
        }
      }
    },
    { auto: true },
  ],
});

export { expect };
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { test as base, expect } from './auth.fixture.js';
import { createAdvertisement, deleteOwnedAdvertisement } from '../helpers/advertisements.js';

const photoPath = fileURLToPath(new URL('../assets/test-photo.png', import.meta.url));

export const test = base.extend({
  rememberAdvertisement: async ({ request, auth }, use) => {
    const ids = new Set();

    try {
      await use(id => {
        ids.add(id);
      });
    } finally {
      const failures = [];
      for (const id of ids) {
        try {
          await deleteOwnedAdvertisement(request, auth, id);
        } catch (error) {
          failures.push(error);
        }
      }

      if (failures.length > 0) {
        throw new AggregateError(failures, 'Не удалось удалить тестовые объявления');
      }
    }
  },

  createTestAdvertisement: async ({ request, auth, rememberAdvertisement }, use) => {
    await use(async () => {
      const fields = {
        title: `UI-${randomUUID()}`,
        description: 'Тестовое объявление для проверки избранного',
        price: '1250',
        quantity: '3',
      };
      const id = await createAdvertisement(request, auth, fields, photoPath);
      rememberAdvertisement(id);
      return { id, title: fields.title };
    });
  },
});

export { expect };

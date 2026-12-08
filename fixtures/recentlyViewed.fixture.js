import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { test as base, expect } from '@playwright/test';
import { loadCredentials } from '../configs/environment.js';
import { login } from '../helpers/auth.js';

const advertisementsPath = '/api/v1/advertisement';

export const test = base.extend({
  testAdvertisements: async ({ request }, use) => {
    const { token } = await login(request, loadCredentials());
    const headers = { Authorization: `Bearer ${token}` };
    const photo = await readFile(new URL('../assets/test-photo.png', import.meta.url));
    const createdIds = new Set();

    // Удаляем только объявления, созданные этой фикстурой в текущем тесте.
    async function remove(id) {
      if (!createdIds.has(id)) {
        throw new Error(`Объявление ${id} не создано текущим тестом`);
      }

      const response = await request.delete(advertisementsPath, { headers, params: { id } });
      expect(response.status(), `HTTP-статус удаления тестового объявления ${id}`).toBe(204);
      createdIds.delete(id);
    }

    async function create(count) {
      const advertisements = [];
      for (let index = 0; index < count; index += 1) {
        const title = `UI-history-${randomUUID()}`;
        const response = await request.post(advertisementsPath, {
          headers,
          multipart: {
            title,
            description: 'Тестовое объявление для истории просмотров',
            price: '100',
            quantity: '1',
            photos: { name: 'test-photo.png', mimeType: 'image/png', buffer: photo },
          },
        });
        expect(response.status(), `HTTP-статус создания объявления ${title}`).toBe(201);
        const { id } = await response.json();
        expect(id, `ID объявления ${title}`).toBeTruthy();
        createdIds.add(id);
        advertisements.push({ id, title });
      }
      return advertisements;
    }

    try {
      await use({ create, remove });
    } finally {
      const errors = [];
      for (const id of createdIds) {
        try {
          await remove(id);
        } catch (error) {
          errors.push(error);
        }
      }
      if (errors.length > 0) {
        throw new AggregateError(errors, 'Не удалось очистить все тестовые объявления');
      }
    }
  },
});

export { expect };

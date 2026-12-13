import { test as base, expect } from './auth.fixture.js';
import { deleteOwnedAdvertisement } from '../helpers/advertisements.js';

export const test = base.extend({
  publication: async ({ auth, authedPage, request }, use) => {
    const ids = new Set();
    const pending = [];
    const failures = [];

    async function saveId(browserRequest) {
      try {
        const response = await browserRequest.response();
        if (response?.status() !== 201) return;

        const { id } = await response.json();
        if (!id) throw new Error('В ответе публикации нет ID объявления');
        ids.add(id);
      } catch (error) {
        failures.push(error);
      }
    }

    function trackPublication(browserRequest) {
      const { pathname } = new URL(browserRequest.url());
      if (browserRequest.method() === 'POST' && pathname === '/api/v1/advertisement') {
        pending.push(saveId(browserRequest));
      }
    }

    authedPage.on('request', trackPublication);
    try {
      await use();
    } finally {
      authedPage.off('request', trackPublication);
      await Promise.all(pending);

      for (const id of ids) {
        try {
          await deleteOwnedAdvertisement(request, auth, id);
        } catch (error) {
          failures.push(error);
        }
      }

      if (failures.length > 0) {
        throw new AggregateError(failures, 'Не удалось очистить данные теста публикации');
      }
    }
  },
});

export { expect };

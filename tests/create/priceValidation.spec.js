import { fileURLToPath } from 'node:url';
import { test, expect } from '../../fixtures/auth.fixture.js';
import { CreateAdvertisementPage } from '../../pages/createAdvertisementPage.js';

const photoPath = fileURLToPath(new URL('../../assets/test-photo.png', import.meta.url));

test('форма объявления отклоняет цену выше 1 000 000 ₽', async ({ authedPage }) => {
  const createPage = new CreateAdvertisementPage(authedPage);
  const advertisement = {
    title: 'Тестовое объявление',
    description: 'Проверка ограничения цены',
    price: '1000001',
    quantity: '3',
  };
  let publicationAttempts = 0;

  await authedPage.route(url => url.pathname === '/api/v1/advertisement', async route => {
    if (route.request().method() === 'POST') {
      publicationAttempts += 1;
      await route.abort();
      return;
    }

    await route.continue();
  });

  await createPage.open();
  await createPage.fill(advertisement, photoPath);
  await createPage.publish();

  await expect(createPage.error('Цена не должна превышать 1 000 000 ₽')).toBeVisible();
  await expect(createPage.title).toHaveValue(advertisement.title);
  await expect(createPage.description).toHaveValue(advertisement.description);
  await expect(createPage.price).toHaveValue(advertisement.price);
  await expect(createPage.quantity).toHaveValue(advertisement.quantity);
  await expect(createPage.photoPreview).toBeVisible();
  expect(publicationAttempts, 'Форма с недопустимой ценой не отправляет запрос на публикацию').toBe(0);
});

import { fileURLToPath } from 'node:url';
import { test, expect } from '../../fixtures/auth.fixture.js';
import { CreateAdvertisementPage } from '../../pages/createAdvertisementPage.js';

const photoPath = fileURLToPath(new URL('../../assets/test-photo.png', import.meta.url));

const cases = [
  {
    name: 'форма объявления отклоняет цену выше 1 000 000 ₽',
    price: '1000001',
    quantity: '3',
    message: 'Цена не должна превышать 1 000 000 ₽',
  },
  {
    name: 'форма объявления отклоняет количество выше 100',
    price: '1250',
    quantity: '101',
    message: 'Количество не должно превышать 100',
  },
];

for (const { name, price, quantity, message } of cases) {
  test(name, async ({ authedPage }) => {
    const createPage = new CreateAdvertisementPage(authedPage);
    const advertisement = {
      title: 'Тестовое объявление',
      description: 'Проверка ограничения формы',
      price,
      quantity,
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

    await expect(createPage.error(message)).toBeVisible();
    await expect(createPage.title).toHaveValue(advertisement.title);
    await expect(createPage.description).toHaveValue(advertisement.description);
    await expect(createPage.price).toHaveValue(price);
    await expect(createPage.quantity).toHaveValue(quantity);
    await expect(createPage.photoPreview).toBeVisible();
    expect(publicationAttempts, 'Форма с ошибкой не отправляет запрос на публикацию').toBe(0);
  });
}

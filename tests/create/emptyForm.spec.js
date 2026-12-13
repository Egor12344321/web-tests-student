import { test, expect } from '../../fixtures/auth.fixture.js';
import { CreateAdvertisementPage } from '../../pages/createAdvertisementPage.js';

test('пустая форма объявления показывает ошибки обязательных полей', async ({ authedPage }) => {
  const createPage = new CreateAdvertisementPage(authedPage);

  await createPage.open();
  await createPage.publish();

  await expect(createPage.form, 'Форма остаётся открытой после отправки').toBeVisible();
  await expect(createPage.error('Введите название объявления')).toBeVisible();
  await expect(createPage.error('Добавьте описание')).toBeVisible();
  await expect(createPage.error('Загрузите хотя бы одну фотографию')).toBeVisible();
});

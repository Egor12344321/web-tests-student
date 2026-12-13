import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { test, expect } from '../../fixtures/publication.fixture.js';
import { AdvertisementPage } from '../../pages/advertisementPage.js';
import { CatalogPage } from '../../pages/catalogPage.js';
import { CreateAdvertisementPage } from '../../pages/createAdvertisementPage.js';
import { MainPage } from '../../pages/mainPage.js';
import { MyAdvertisementsPage } from '../../pages/myAdvertisementsPage.js';
import { ProfilePage } from '../../pages/profilePage.js';

const photoPath = fileURLToPath(new URL('../../assets/test-photo.png', import.meta.url));

test('опубликованное объявление отображается в профиле и каталоге', async ({
  publication, authedPage,
}) => {
  const advertisement = {
    title: `UI-${randomUUID()}`,
    description: 'Тестовое объявление для проверки публикации',
    price: '1250',
    quantity: '3',
  };
  const createPage = new CreateAdvertisementPage(authedPage);
  const mainPage = new MainPage(authedPage);
  const profile = new ProfilePage(authedPage);
  const myAdvertisements = new MyAdvertisementsPage(authedPage);
  const catalog = new CatalogPage(authedPage);
  const details = new AdvertisementPage(authedPage);

  await test.step('Публикуем объявление через форму', async () => {
    await createPage.open();
    await createPage.fill(advertisement, photoPath);
    await createPage.publish();
    await expect(authedPage).toHaveURL(/\/my\/advertisements\/?$/);
  });

  await test.step('Проверяем объявление в разделе «Мои объявления»', async () => {
    await mainPage.openProfile();
    await profile.openMyAdvertisements();
    await expect(myAdvertisements.advertisement(advertisement.title)).toBeVisible();
  });

  await test.step('Находим объявление в каталоге и открываем карточку', async () => {
    await catalog.open();
    await catalog.search(advertisement.title);
    await expect(catalog.cards, 'По уникальному названию найдена одна карточка').toHaveCount(1);
    await expect(catalog.card(advertisement.title)).toBeVisible();
    await catalog.openAdvertisement(advertisement.title);
  });

  await test.step('Проверяем поля и фото в открытой карточке', async () => {
    const price = new Intl.NumberFormat('ru-RU').format(Number(advertisement.price));
    await expect(details.title).toHaveText(advertisement.title);
    await expect(details.description).toHaveText(advertisement.description);
    await expect(details.price).toHaveText(`${price} ₽`);
    await expect(details.quantity).toHaveText(`В наличии ${advertisement.quantity} шт.`);
    await expect(details.photo).toBeVisible();
  });
});

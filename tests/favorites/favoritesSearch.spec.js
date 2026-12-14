import { test, expect } from '../../fixtures/advertisements.fixture.js';
import { AdvertisementCard } from '../../pages/advertisementCard.js';
import { CatalogPage } from '../../pages/catalogPage.js';
import { FavoritesPage } from '../../pages/favoritesPage.js';

test('поиск без совпадений показывает пустую выдачу и сохраняет избранное', async ({ page, createTestAdvertisement }) => {
  const advertisements = [await createTestAdvertisement(), await createTestAdvertisement()];
  const catalog = new CatalogPage(page);
  const favorites = new FavoritesPage(page);

  await catalog.open();
  for (const { title } of advertisements) {
    await catalog.search(title);
    const card = new AdvertisementCard(catalog.card(title));
    await card.toggleFavorite();
  }
  await catalog.openFavorites();
  await expect(favorites.cards, 'Перед поиском видны обе добавленные карточки').toHaveCount(advertisements.length);

  await favorites.search('несуществующее');

  await expect(favorites.cards, 'По запросу без совпадений карточек нет').toHaveCount(0);
  await expect(favorites.emptyMessage).toBeVisible();

  await favorites.search('');

  await expect(favorites.cards, 'После очистки поиска возвращаются обе карточки').toHaveCount(advertisements.length);
  for (const { id, title } of advertisements) {
    const card = new AdvertisementCard(favorites.card(title));
    await expect(card.title).toBeVisible();
    await expect(card.link).toHaveAttribute('href', `/advertisements/${id}`);
    await expect(card.heart, `Объявление «${title}» по-прежнему в избранном`)
      .toHaveAttribute('aria-pressed', 'true');
  }
});

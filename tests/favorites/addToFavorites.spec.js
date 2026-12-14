import { test, expect } from '../../fixtures/advertisements.fixture.js';
import { AdvertisementCard } from '../../pages/advertisementCard.js';
import { CatalogPage } from '../../pages/catalogPage.js';
import { FavoritesPage } from '../../pages/favoritesPage.js';

test('гость добавляет объявление в избранное из каталога', async ({ page, createTestAdvertisement }) => {
  const { id, title } = await createTestAdvertisement();
  const catalog = new CatalogPage(page);
  const favorites = new FavoritesPage(page);
  const catalogCard = new AdvertisementCard(catalog.card(title));
  const favoriteCard = new AdvertisementCard(favorites.card(title));

  await catalog.open();
  await catalog.search(title);
  await expect(catalogCard.heart, 'До добавления сердечко в каталоге не выбрано')
    .toHaveAttribute('aria-pressed', 'false');

  await catalogCard.toggleFavorite();
  await expect(catalogCard.heart, 'После добавления сердечко в каталоге выбрано')
    .toHaveAttribute('aria-pressed', 'true');

  await catalog.openFavorites();
  await expect(favoriteCard.title).toBeVisible();
  await expect(favoriteCard.title).toHaveText(title);
  await expect(favoriteCard.link, 'В избранном карточка с ID подготовленного объявления')
    .toHaveAttribute('href', `/advertisements/${id}`);
  await expect(favoriteCard.heart).toHaveAttribute('aria-pressed', 'true');
});

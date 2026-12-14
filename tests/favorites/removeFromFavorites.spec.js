import { test, expect } from '../../fixtures/advertisements.fixture.js';
import { AdvertisementCard } from '../../pages/advertisementCard.js';
import { CatalogPage } from '../../pages/catalogPage.js';
import { FavoritesPage } from '../../pages/favoritesPage.js';

test('гость удаляет объявление из избранного', async ({ page, createTestAdvertisement }) => {
  const { id, title } = await createTestAdvertisement();
  const catalog = new CatalogPage(page);
  const favorites = new FavoritesPage(page);
  const catalogCard = new AdvertisementCard(catalog.card(title));
  const favoriteCard = new AdvertisementCard(favorites.card(title));
  const advertisementPath = `/advertisements/${id}`;

  await catalog.open();
  await catalog.search(title);
  await catalogCard.toggleFavorite();
  await catalog.openFavorites();
  await expect(favoriteCard.link).toHaveAttribute('href', advertisementPath);
  await expect(favoriteCard.heart).toHaveAttribute('aria-pressed', 'true');

  await favoriteCard.toggleFavorite();

  await expect(favorites.cards, 'После удаления единственной карточки список пуст').toHaveCount(0);
  await expect(favorites.emptyMessage).toBeVisible();

  await catalog.open();
  await catalog.search(title);
  await expect(catalogCard.link).toHaveAttribute('href', advertisementPath);
  await expect(catalogCard.heart, 'В каталоге сердечко удалённого из избранного объявления не выбрано')
    .toHaveAttribute('aria-pressed', 'false');
});

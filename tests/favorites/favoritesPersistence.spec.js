import { test, expect } from '../../fixtures/advertisements.fixture.js';
import { AdvertisementCard } from '../../pages/advertisementCard.js';
import { CatalogPage } from '../../pages/catalogPage.js';
import { FavoritesPage } from '../../pages/favoritesPage.js';

test('избранное гостя сохраняется после обновления страницы', async ({ page, createTestAdvertisement }) => {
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

  await page.reload();

  await expect(favoriteCard.title, 'После обновления карточка остаётся в избранном').toBeVisible();
  await expect(favoriteCard.link).toHaveAttribute('href', advertisementPath);
  await expect(favoriteCard.heart, 'После обновления сердечко остаётся выбранным')
    .toHaveAttribute('aria-pressed', 'true');
});

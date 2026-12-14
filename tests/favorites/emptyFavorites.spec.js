import { test, expect } from '@playwright/test';
import { FavoritesPage } from '../../pages/favoritesPage.js';

test('при первом открытии избранное гостя пустое', async ({ page }) => {
  const favorites = new FavoritesPage(page);

  await favorites.open();

  await expect(favorites.heading).toBeVisible();
  await expect(favorites.heading).toHaveText('Избранное');
  await expect(favorites.emptyMessage).toBeVisible();
  await expect(favorites.cards, 'В новом гостевом контексте нет избранных объявлений').toHaveCount(0);
});

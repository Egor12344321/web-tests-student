import { BasePage } from './basePage.js';

export class FavoritesPage extends BasePage {
  constructor(page) {
    super(page);
    const content = page.getByRole('main');

    this.heading = content.locator('[data-marker="favorites-title"]');
    this.emptyMessage = content.getByText('В избранном пока пусто', { exact: true });
    this.cards = content.locator('[data-marker="advertisement-card"]');
  }

  async open() {
    await super.open('/favorites');
  }
}

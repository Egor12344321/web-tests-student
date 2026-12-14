import { BasePage } from './basePage.js';

export class FavoritesPage extends BasePage {
  constructor(page) {
    super(page);
    const content = page.getByRole('main');

    this.heading = content.locator('[data-marker="favorites-title"]');
    this.emptyMessage = content.getByText('В избранном пока пусто', { exact: true });
    this.searchInput = content.locator('[data-marker="favorites-search"]');
    this.cards = content.locator('[data-marker="advertisement-card"]');
  }

  async open() {
    await super.open('/favorites');
  }

  async search(query) {
    await this.searchInput.fill(query);
  }

  card(title) {
    const heading = this.page.getByRole('heading', { name: title, exact: true });
    return this.cards.filter({ has: heading });
  }
}

import { BasePage } from './basePage.js';

export class CatalogPage extends BasePage {
  constructor(page) {
    super(page);
    this.searchInput = page.locator('[data-marker="search-input"]');
    this.cards = page.getByRole('main').locator('[data-marker="advertisement-card"]');
  }

  async search(title) {
    await this.searchInput.fill(title);
  }

  card(title) {
    const heading = this.page.getByRole('heading', { name: title, exact: true });
    return this.cards.filter({ has: heading });
  }

  async openAdvertisement(title) {
    await this.card(title).locator('a[href^="/advertisements/"]').click();
  }
}

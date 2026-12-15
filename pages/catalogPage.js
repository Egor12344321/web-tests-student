import { BasePage } from './basePage.js';
import { AdvertisementCard } from './advertisementCard.js';

export class CatalogPage extends BasePage {
  constructor(page) {
    super(page);
    this.searchInput = page.locator('[data-marker="search-input"]');
    this.favoritesLink = page.locator('[data-marker="favorites-link-guest"]');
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
    const card = new AdvertisementCard(this.card(title));
    await card.open();
  }

  async openFavorites() {
    await this.favoritesLink.click();
    await this.page.waitForURL(/\/favorites\/?$/);
  }
}

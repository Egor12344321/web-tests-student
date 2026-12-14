export class AdvertisementCard {
  constructor(card) {
    this.title = card.locator('[data-marker="ad-card-title"]');
    this.link = card.locator('a[href^="/advertisements/"]');
    this.heart = card.locator('[data-marker="favorite-button"]');
  }

  async open() {
    await this.link.click();
  }

  async toggleFavorite() {
    await this.heart.click();
  }
}

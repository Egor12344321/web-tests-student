import { BasePage } from './basePage.js';

const guestHistoryKey = 'guest_recently_viewed:v1';

export class RecentlyViewedPage extends BasePage {
  constructor(page) {
    super(page);
    this.historyLink = page.locator('[data-marker="recently-viewed-link"]');
    this.heading = page.getByRole('heading', { name: 'Недавно просмотренные', exact: true });
    this.emptyMessage = page.getByText('Вы ещё не смотрели объявления', { exact: true });
    this.clearButton = page.locator('[data-marker="recently-viewed-clear-button"]');
    this.sortButton = page.locator('[data-marker="recently-viewed-sort-button"]');
    this.cards = page.getByRole('main').locator('[data-marker="advertisement-card"]');
    this.cardTitles = this.cards.locator('[data-marker="ad-card-title"]');
    this.advertisementTitle = page.locator('[data-marker="ad-title"]');
  }

  async open() {
    await super.open('/recently-viewed');
  }

  async openFromHeader() {
    await this.historyLink.click();
  }

  async viewAdvertisement(id) {
    await super.open(`/advertisements/${id}`);
    await this.advertisementTitle.waitFor();
    // Дожидаемся записи просмотра, прежде чем покидать страницу объявления.
    await this.page.waitForFunction(
      ({ key, id }) => (localStorage.getItem(key) ?? '').includes(id),
      { key: guestHistoryKey, id },
    );
  }

  async selectSort(label) {
    if ((await this.sortButton.innerText()).trim() !== label) {
      await this.sortButton.click();
    }
  }

  card(title) {
    return this.cards.filter({ has: this.page.getByRole('heading', { name: title, exact: true }) });
  }

  async openAdvertisementFromHistory(title) {
    await this.card(title).getByRole('link').click();
  }

  async clearHistory() {
    await this.clearButton.click();
  }
}

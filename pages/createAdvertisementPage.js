import { BasePage } from './basePage.js';

export class CreateAdvertisementPage extends BasePage {
  constructor(page) {
    super(page);
    this.form = page.locator('[data-marker="create-ad-form"]');
    this.publishButton = this.form.locator('[data-marker="submit-button"]');
  }

  async open() {
    await super.open('/advertisements/create');
  }

  async publish() {
    await this.publishButton.click();
  }

  error(message) {
    return this.form.getByText(message, { exact: true });
  }
}

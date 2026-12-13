import { BasePage } from './basePage.js';

export class CreateAdvertisementPage extends BasePage {
  constructor(page) {
    super(page);
    this.form = page.locator('[data-marker="create-ad-form"]');
    this.title = this.form.locator('[data-marker="title-input"]');
    this.description = this.form.locator('[data-marker="description-input"]');
    this.price = this.form.locator('[data-marker="price-input"]');
    this.quantityToggle = this.form.locator('[data-marker="quantity-toggle"]');
    this.quantity = this.form.locator('[data-marker="quantity-input"]');
    this.photo = this.form.locator('[data-marker="photo-input"]');
    this.photoPreview = this.form.locator('[data-marker="photo-gallery"] img');
    this.publishButton = this.form.locator('[data-marker="submit-button"]');
  }

  async open() {
    await super.open('/advertisements/create');
  }

  async fill({ title, description, price, quantity }, photoPath) {
    await this.title.fill(title);
    await this.description.fill(description);
    await this.price.fill(price);
    await this.quantityToggle.click();
    await this.quantity.fill(quantity);
    await this.photo.setInputFiles(photoPath);
  }

  async publish() {
    await this.publishButton.click();
  }

  error(message) {
    return this.form.getByText(message, { exact: true });
  }
}

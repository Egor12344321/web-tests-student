import { BasePage } from './basePage.js';

export class RegistrationPage extends BasePage {
  constructor(page) {
    super(page);
    const form = page.locator('[data-marker="register-form"]');

    this.firstNameInput = form.locator('[data-marker="first-name-input"]');
    this.emailInput = form.locator('[data-marker="email-input"]');
    this.passwordInput = form.locator('[data-marker="password-input"]');
    this.confirmPasswordInput = form.locator('[data-marker="confirm-password-input"]');
    this.submitButton = form.locator('[data-marker="submit-button"]');
  }

  async fill({ firstName, email, password }) {
    await this.firstNameInput.fill(firstName);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.confirmPasswordInput.fill(password);
  }

  async submit() {
    await this.submitButton.click();
  }
}
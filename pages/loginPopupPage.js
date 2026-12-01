import { BasePage } from './basePage.js';

export class LoginPopupPage extends BasePage {
  constructor(page) {
    super(page);
    this.submitButton = page.locator('[data-marker="login-submit-button"]');
    this.emailError = page.locator('[data-marker="email-error"]');
    this.passwordError = page.locator('[data-marker="password-error"]');
    this.emailInput = page.locator('[data-marker="email-input"]');
    this.registrationLink = page.locator('a[href="/auth/register"]');
  }

  async submit() {
    await this.submitButton.click();
  }

  async fillEmail(email) {
    await this.emailInput.fill(email);
  }
  
  async openRegistration() {
    await this.registrationLink.click();
  }
}
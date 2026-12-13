import { test, expect } from '@playwright/test';
import { CreateAdvertisementPage } from '../../pages/createAdvertisementPage.js';
import { LoginPage } from '../../pages/loginPage.js';

test('гость переходит на страницу входа при открытии формы объявления', async ({ page }) => {
  const createPage = new CreateAdvertisementPage(page);
  const loginPage = new LoginPage(page);

  await createPage.open();

  await expect(page, 'Гость перенаправлен на страницу входа').toHaveURL(/\/auth\/login\/?$/);
  await expect(loginPage.heading).toBeVisible();
  await expect(loginPage.heading).toHaveText('Вход в аккаунт');
});

import { test, expect } from '../../fixtures/auth.fixture.js';
import { MainPage } from '../../pages/mainPage.js';
import { LoginPopupPage } from '../../pages/loginPopupPage.js';
import { ProfilePage } from '../../pages/profilePage.js';
import { loadCredentials } from '../../configs/environment.js';

test('пустая форма показывает ошибки email и пароля', async ({ page }) => {
  const mainPage = new MainPage(page);
  const loginPopup = new LoginPopupPage(page);

  await mainPage.open();
  await mainPage.openLogin();
  await loginPopup.submit();

  await expect(loginPopup.emailError).toHaveText('Email обязателен');
  await expect(loginPopup.passwordError).toHaveText('Пароль обязателен');
});

test('профиль показывает email пользователя после входа через API', async ({ authedPage }) => {
    const mainPage = new MainPage(authedPage);
    const profilePage = new ProfilePage(authedPage);
    const { email } = loadCredentials();
  
    await mainPage.open();
    await mainPage.openProfile();
  
    await expect(authedPage).toHaveURL(/\/my\/profile\/?$/);
    await expect(profilePage.email).toHaveText(email);
  });
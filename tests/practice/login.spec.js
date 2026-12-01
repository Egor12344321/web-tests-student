import { test, expect } from '../../fixtures/auth.fixture.js';
import { MainPage } from '../../pages/mainPage.js';
import { LoginPopupPage } from '../../pages/loginPopupPage.js';
import { ProfilePage } from '../../pages/profilePage.js';
import { loadCredentials } from '../../configs/environment.js';
import { randomUUID } from 'node:crypto';
import { RegistrationPage } from '../../pages/registrationPage.js';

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

test('форма входа сохраняет введённый email', async ({ page }) => {
    const mainPage = new MainPage(page);
    const loginPopup = new LoginPopupPage(page);
    const email = 'student@example.com';
  
    await mainPage.open();
    await mainPage.openLogin();
    await loginPopup.fillEmail(email);
  
    await expect(loginPopup.emailInput).toHaveValue(email);
  });
  
test('после регистрации в профиле отображается email нового пользователя', async ({ page }) => {
    const mainPage = new MainPage(page);
    const loginPopup = new LoginPopupPage(page);
    const registrationPage = new RegistrationPage(page);
    const profilePage = new ProfilePage(page);
  
    const user = {
      firstName: 'Test',
      email: `qa-${randomUUID()}@example.com`,
      password: `Qa1!${randomUUID()}`,
    };
  
    await mainPage.open();
    await mainPage.openLogin();
    await loginPopup.openRegistration();
  
    await expect(page).toHaveURL(/\/auth\/register\/?$/);
    await expect(page.getByRole('heading', { name: 'Регистрация', exact: true })).toBeVisible();
  
    await registrationPage.fill(user);
    await registrationPage.submit();
  
    await expect(page).not.toHaveURL(/\/auth\/register\/?$/);
    await mainPage.openProfile();
  
    await expect(page).toHaveURL(/\/my\/profile\/?$/);
    await expect(profilePage.email).toHaveText(user.email);
  });
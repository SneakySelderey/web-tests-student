import { randomUUID } from 'node:crypto';

import { loadCredentials } from '../../configs/environment.js';
import { expect, test } from '../../fixtures/auth.fixture.js';
import { LoginPopupPage } from '../../pages/loginPopupPage.js';
import { MainPage } from '../../pages/mainPage.js';
import { ProfilePage } from '../../pages/profilePage.js';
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

test('вход через API открывает профиль с email учебного аккаунта', async ({ authedPage }) => {
  const { email } = loadCredentials();
  const mainPage = new MainPage(authedPage);
  const profilePage = new ProfilePage(authedPage);

  await mainPage.openProfile();

  await expect(profilePage.email(email)).toBeVisible();
});

test('регистрация через форму показывает email нового аккаунта в профиле', async ({ page }) => {
  const mainPage = new MainPage(page);
  const loginPopup = new LoginPopupPage(page);
  const registrationPage = new RegistrationPage(page);
  const profilePage = new ProfilePage(page);
  const account = {
    firstName: 'Иван',
    lastName: 'Тестов',
    email: `ui-test-${randomUUID()}@example.com`,
    password: `Ui7!${randomUUID().slice(0, 18)}`,
  };

  await mainPage.open();
  await mainPage.openLogin();
  await loginPopup.openRegistration();
  await expect(page).toHaveURL(/\/auth\/register\/?$/);
  await registrationPage.register(account);
  await mainPage.openProfile();

  await expect(profilePage.email(account.email)).toBeVisible();
});

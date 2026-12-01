import { BasePage } from './basePage.js';

export class RegistrationPage extends BasePage {
  constructor(page) {
    super(page);
    const form = page.locator('form').filter({ has: page.locator('input[type="email"]') });

    this.firstName = form.getByLabel(/^Имя\s*\*?$/i);
    this.lastName = form.getByLabel(/^Фамилия\s*\*?$/i);
    this.email = form.locator('input[type="email"]');
    this.password = form.getByLabel(/^Пароль\s*\*?$/i);
    this.passwordConfirmation = form.getByLabel(/^(Повторите|Подтвердите|Подтверждение|Повтор) пароль/i);
    this.submitButton = form.getByRole('button', { name: /^(Зарегистрироваться|Создать аккаунт|Регистрация)$/i });
  }

  async register({ firstName, lastName, email, password }) {
    await this.firstName.fill(firstName);
    await this.lastName.fill(lastName);
    await this.email.fill(email);
    await this.password.fill(password);
    await this.passwordConfirmation.fill(password);
    await this.submitButton.click();
  }
}

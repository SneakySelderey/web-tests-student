import { BasePage } from './basePage.js';

export class MainPage extends BasePage {
  constructor(page) {
    super(page);
    const header = page.getByRole('banner');

    this.loginButton = header.locator('[data-marker="login-button-desktop"]');
    this.userMenu = header.locator('[data-marker="user-menu-button"]');
    this.profileLink = header.locator('[data-marker="profile-link"]');
  }

  async openLogin() {
    await this.loginButton.click();
  }

  async openProfile() {
    await this.userMenu.click();
    await this.profileLink.click();
  }
}

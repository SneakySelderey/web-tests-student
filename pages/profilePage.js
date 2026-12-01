import { BasePage } from './basePage.js';

export class ProfilePage extends BasePage {
  constructor(page) {
    super(page);
    this.content = page.getByRole('main');
  }

  email(address) {
    return this.content.getByText(address, { exact: true });
  }
}

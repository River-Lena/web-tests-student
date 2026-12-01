import { BasePage } from './basePage.js';

export class ProfilePage extends BasePage {
  constructor(page) {
    super(page);

    this.email = page
      .locator('main')
      .getByText('Email:', { exact: true })
      .locator('xpath=following-sibling::span');
  }
}
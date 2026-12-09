import { BasePage } from './basePage.js';

export class MyAdvertisementsPage extends BasePage {
  constructor(page) {
    super(page);

    this.content = page.locator('main');
  }

  advertisementTitle(title) {
    return this.content.getByText(title, { exact: true });
  }
}
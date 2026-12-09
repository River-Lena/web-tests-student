import { BasePage } from './basePage.js';
import { AdvertisementCard } from './advertisementCard.js';

export class MainPage extends BasePage {
  constructor(page) {
    super(page);

    this.loginButton = page.locator(
      '[data-marker="login-button-desktop"]'
    );
    this.userMenuButton = page.locator(
      '[data-marker="user-menu-button"]'
    );
    this.profileLink = page.locator('[data-marker="profile-link"]');
    this.searchInput = page.locator('[data-marker="search-input"]');
    this.cards = page.locator('[data-marker="advertisement-card"]');
  }

  async openLogin() {
    await this.loginButton.click();
  }

  async openProfile() {
    await this.userMenuButton.click();
    await this.profileLink.click();
  }

  async search(query) {
    await this.searchInput.fill(query);
  }

  card(id) {
    return new AdvertisementCard(this.page, id);
  }

}
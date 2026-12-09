export class AdvertisementCard {
  constructor(page, id) {
    const href = `/advertisements/${id}`;

    this.root = page
      .locator('[data-marker="advertisement-card"]')
      .filter({
        has: page.locator(`a[href="${href}"]`),
      });

    this.link = this.root.locator(`a[href="${href}"]`);

    this.title = this.root.locator(
      '[data-marker="ad-card-title"]'
    );

    this.favoriteButton = this.root.locator(
      '[data-marker="favorite-button"]'
    );
  }

  async toggleFavorite() {
    await this.favoriteButton.click();
  }

  async open() {
    await this.link.click();
  }
}
import { BasePage } from './basePage.js';
import { AdvertisementCard } from './advertisementCard.js';

export class FavoritesPage extends BasePage {
  constructor(page) {
    super(page);

    this.heading = page.getByRole('heading', {
      name: 'Избранное',
      exact: true,
    });

    this.emptyMessage = page.getByText(
      'В избранном пока пусто',
      { exact: true }
    );

    this.searchInput = page.getByPlaceholder(
      'Поиск по названию'
    );

    this.cards = page.locator('[data-marker="advertisement-card"]');
  }

  async open() {
    await super.open('/favorites');
  }

  async search(query) {
    await this.searchInput.fill(query);
  }

  card(id) {
    return new AdvertisementCard(this.page, id);
  }

}
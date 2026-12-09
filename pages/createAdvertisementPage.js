import { BasePage } from './basePage.js';

export class CreateAdvertisementPage extends BasePage {
  constructor(page) {
    super(page);

    this.form = page.locator('[data-marker="create-ad-form"]');

    this.titleInput = this.form.locator(
      '[data-marker="title-input"]'
    );
    this.descriptionInput = this.form.locator(
      '[data-marker="description-input"]'
    );
    this.priceInput = this.form.locator(
      '[data-marker="price-input"]'
    );
    this.photoInput = this.form.locator(
      '[data-marker="photo-input"]'
    );
    this.quantityToggle = this.form.locator(
      '[data-marker="quantity-toggle"]'
    );
    this.quantityInput = this.form.locator(
      '[data-marker="quantity-input"]'
    );
    this.photoPreviews = this.form.locator(
      '[data-marker="photo-gallery"] img'
    );

    this.submitButton = this.form.getByRole('button', {
      name: 'Опубликовать',
      exact: true,
    });

    this.titleError = this.form.getByText(
      'Введите название объявления',
      { exact: true }
    );
    this.descriptionError = this.form.getByText(
      'Добавьте описание',
      { exact: true }
    );
    this.photoError = this.form.getByText(
      'Загрузите хотя бы одну фотографию',
      { exact: true }
    );
    this.priceError = this.form.getByText(
      'Цена не должна превышать 1 000 000 ₽',
      { exact: true }
    );
    this.quantityError = this.form.getByText(
      'Количество не должно превышать 100',
      { exact: true }
    );
  }

  async open() {
    await super.open('/advertisements/create');
  }

  async setQuantity(quantity) {
    if (!(await this.quantityInput.isVisible())) {
      await this.quantityToggle.click();
    }

    await this.quantityInput.fill(String(quantity));
  }

  async fill({ title, description, price, quantity, photoPath }) {
    await this.titleInput.fill(title);
    await this.descriptionInput.fill(description);
    await this.priceInput.fill(String(price));
    await this.setQuantity(quantity);
    await this.photoInput.setInputFiles(photoPath);
  }

  async submit() {
    await this.submitButton.click();
  }
}
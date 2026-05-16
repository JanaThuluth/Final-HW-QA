import { Page, Locator, expect } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly productItems: Locator;
  readonly productNames: Locator;
  readonly productPrices: Locator;
  readonly sortDropdown: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartLink = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.productItems = page.locator('.inventory_item');
    this.productNames = page.locator('.inventory_item_name');
    this.productPrices = page.locator('.inventory_item_price');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
  }

  async goto() {
   await this.page.goto('/inventory.html', {
    waitUntil: 'domcontentloaded',
    timeout: 60000,
  });

  await this.productItems.first().waitFor({
    state: 'visible',
    timeout: 15000,
  });
  }

  async addProductByName(productName: string) {
    const product = this.productItems.filter({ hasText: productName });
    const addButton = product.getByRole('button', { name: 'Add to cart' });

    await expect(addButton).toBeVisible();
    await addButton.click();

    await expect(product.getByRole('button', { name: 'Remove' })).toBeVisible();
  }

  async openCart() {
    await this.cartLink.click();
  }

  getCartBadge(): Locator {
    return this.cartBadge;
  }

  async getCartBadgeCount() {
    if (!(await this.cartBadge.count())) {
      return 0;
    }

    const text = await this.cartBadge.innerText();
    return Number(text.trim()) || 0;
  }

  getProductItems(): Locator {
    return this.productItems;
  }

  async sortByValue(value: string) {
    await this.sortDropdown.selectOption(value);
  }

  async getProductNames() {
    const names = await this.productNames.allTextContents();
    return names.map(name => name.trim());
  }

  async getProductPrices() {
    const prices = await this.productPrices.allTextContents();
    return prices.map(price => price.trim());
  }
}
import { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly cartItemNames: Locator;
  readonly cartBadge: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator('.cart_item');
    this.cartItemNames = page.locator('.inventory_item_name');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
  }

  async goto() {
    await this.page.goto('/cart.html');
  }

  getCartItems(): Locator {
    return this.cartItems;
  }

  async getCartItemNames() {
    const names = await this.cartItemNames.allTextContents();
    return names.map(name => name.trim());  
  }

  async isProductInCart(productName: string){
    const item = this.cartItems.filter({ hasText: productName });
    return await item.count() > 0;
  }

  async removeProductByName(productName: string) {
    const item = this.cartItems.filter({ hasText: productName });
    await item.getByRole('button', { name: 'Remove' }).click();
  }

  async getCartBadgeCount() {
    if (!(await this.cartBadge.count())) {
      return 0;
    }

    const value = await this.cartBadge.innerText();
    return Number(value.trim()) || 0;
  }

  async proceedToCheckout(){
    await this.checkoutButton.click();
  }

  async continueShopping() {
    await this.continueShoppingButton.click();
  }
}

import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage.js';
import { CartPage } from '../pages/CartPage.js';

const backpack = 'Sauce Labs Backpack';
const bikeLight = 'Sauce Labs Bike Light';

test.describe('Add to Cart Feature', () => {
  test.beforeEach(async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.goto();
  });

  test('Add one product to cart and verify it exists in the cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    // Arrange
    // Products page is already loaded in beforeEach.

    // Act
    await productsPage.addProductByName(backpack);
    await productsPage.openCart();

    // Assert
    await expect(cartPage.getCartItems()).toHaveCount(1);
    expect(await cartPage.isProductInCart(backpack)).toBe(true);
  });

  test('Add multiple products to cart and verify both exist in the cart', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    // Arrange
    // Products page is already loaded in beforeEach.

    // Act
    await productsPage.addProductByName(backpack);
    await productsPage.addProductByName(bikeLight);
    await productsPage.openCart();

    // Assert
    await expect(cartPage.getCartItems()).toHaveCount(2);

    const itemNames = await cartPage.getCartItemNames();
    expect(itemNames).toContain(backpack);
    expect(itemNames).toContain(bikeLight);
  });
});

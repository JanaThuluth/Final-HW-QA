import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage.js';
import { CartPage } from '../pages/CartPage.js';

const backpack = 'Sauce Labs Backpack';
const bikeLight = 'Sauce Labs Bike Light';

test.describe('Remove from Cart Feature', () => {
  
  test.beforeEach(async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.goto();
  });

  test('Add one product, verify it exists in the cart, remove it, and verify the cart is empty', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);


    // Arrange
    await productsPage.addProductByName(backpack);
    await productsPage.openCart();
   expect(await cartPage.isProductInCart(backpack)).toBe(true);


    // Act
    await cartPage.removeProductByName(backpack);

    // Assert
    await expect(cartPage.getCartItems()).toHaveCount(0);
    expect(await cartPage.getCartBadgeCount()).toBe(0);
  });

  test('Add multiple products, remove one, and verify the other product still exists', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    // Arrange
    await productsPage.addProductByName(backpack);
    await productsPage.addProductByName(bikeLight);

    // Act
    await productsPage.openCart();
    await cartPage.removeProductByName(backpack);

    // Assert
    expect(await cartPage.isProductInCart(bikeLight)).toBe(true);
    expect(await cartPage.isProductInCart(backpack)).toBe(false);
    expect(await cartPage.getCartBadgeCount()).toBe(1);
  });

  test('Add multiple products, remove all products, and verify the cart is empty', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    // Arrange
    await productsPage.addProductByName(backpack);
    await productsPage.addProductByName(bikeLight);

    // Act
    await productsPage.openCart();
    await cartPage.removeProductByName(backpack);
    await cartPage.removeProductByName(bikeLight);

    // Assert
    await expect(cartPage.getCartItems()).toHaveCount(0);
    expect(await cartPage.getCartBadgeCount()).toBe(0);
  });
});
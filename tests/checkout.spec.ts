import { test, expect } from '@playwright/test';

import { ProductsPage } from '../pages/ProductsPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';


const backpack = 'Sauce Labs Backpack';
const bikeLight = 'Sauce Labs Bike Light';

const firstName = process.env.FIRST_NAME!;
const lastName = process.env.LAST_NAME!;
const postalCode = process.env.POSTAL_CODE!;

test.describe('Checkout Feature', () => {
  test.beforeEach(async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.goto();
  });

  test('Checkout with one item', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Arrange
    await productsPage.addProductByName(backpack);

    // Act
    await productsPage.openCart();
    await expect(cartPage.getCartItems()).toHaveCount(1);
    await cartPage.proceedToCheckout();
    await checkoutPage.fillCheckoutInformation(firstName, lastName, postalCode);
    await checkoutPage.continueCheckout();
    await checkoutPage.finishCheckout();

    // Assert
    await expect(checkoutPage.getCompleteMessage()).toHaveText('Thank you for your order!');
  });

  test('Checkout with multiple items', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Arrange
    await productsPage.addProductByName(backpack);
    await productsPage.addProductByName(bikeLight);

    // Act
    await productsPage.openCart();
    await expect(cartPage.getCartItems()).toHaveCount(2);
    await cartPage.proceedToCheckout();
    await checkoutPage.fillCheckoutInformation(firstName, lastName, postalCode);
    await checkoutPage.continueCheckout();
    await checkoutPage.finishCheckout();

    // Assert
    await expect(checkoutPage.getCompleteMessage()).toHaveText('Thank you for your order!');
  });

  test('Checkout with empty first name should show error message', async ({ page }) => {
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Arrange
    await productsPage.addProductByName(backpack);

    // Act
    await productsPage.openCart();
    await cartPage.proceedToCheckout();
    await checkoutPage.fillCheckoutInformation('', lastName, postalCode);
    await checkoutPage.continueCheckout();

    // Assert
    await expect(checkoutPage.getErrorMessage()).toBeVisible();
    await expect(checkoutPage.getErrorMessage()).toContainText('First Name is required');
  });
});
import { test, expect } from '@playwright/test';
import { ProductsPage } from '../pages/ProductsPage.js';

test.describe('Sort Feature', () => {
  test.beforeEach(async ({ page }) => {
    const productsPage = new ProductsPage(page);
    await productsPage.goto();
  });

  test('Sort products from A to Z', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    // Arrange
    // Products page is already loaded in beforeEach.

    // Act
    await productsPage.sortByValue('az');
    const names = await productsPage.getProductNames();
    const sortedNames = [...names].sort((a, b) => a.localeCompare(b));

    // Assert
    expect(names).toEqual(sortedNames);
  });

  test('Sort products by price from High to Low', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    // Arrange
    // Products page is already loaded in beforeEach.

    // Act
    await productsPage.sortByValue('hilo');
    const prices = await productsPage.getProductPrices();
    const numericPrices = prices.map(price =>
      Number(price.replace('$', ''))
    );
    const sortedPrices = [...numericPrices].sort((a, b) => b - a);

    // Assert
    expect(numericPrices).toEqual(sortedPrices);
  });

  test('Sort products from Z to A', async ({ page }) => {
    const productsPage = new ProductsPage(page);

    // Arrange
    // Products page is already loaded in beforeEach.

    // Act
    await productsPage.sortByValue('za');
    const names = await productsPage.getProductNames();
    const sortedNames = [...names].sort((a, b) => b.localeCompare(a));

    // Assert
    expect(names).toEqual(sortedNames);
  });
});
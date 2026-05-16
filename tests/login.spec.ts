import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { LoginPage } from '../pages/LoginPage.js';
dotenv.config();

test.describe('Login Feature', () => {

  test('Valid login redirects to inventory page', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Arrange
    await loginPage.goto();

    // Act
    await loginPage.login(process.env.username1!, process.env.password!);

    // Assert
    await expect(page).toHaveURL(/.*inventory/);
  });

  test('Invalid login shows error message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Arrange
    await loginPage.goto();

    // Act
    await loginPage.login('wrong_user', 'wrong_password');

    // Assert
    await expect(loginPage.getErrorMessage()).toBeVisible();
  });

  test('SQL injection login attempt should show error message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Arrange
    await loginPage.goto();

    // Act
    await loginPage.login("' OR '1'='1", 'wrong_password');

    // Assert
    await expect(loginPage.getErrorMessage()).toBeVisible();
    await expect(page).not.toHaveURL(/.*inventory/);
  });

  test('Negative login with empty username shows error message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Arrange
    await loginPage.goto();

    // Act
    await loginPage.login('', process.env.password!);

    // Assert
    await expect(loginPage.getErrorMessage()).toBeVisible();
  });

  test('Empty username and empty password should show error message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Arrange
    await loginPage.goto();

    // Act
    await loginPage.login('', '');

    // Assert
    await expect(loginPage.getErrorMessage()).toBeVisible();
    await expect(page).not.toHaveURL(/.*inventory/);
  });

  test('Locked out user should not be able to login', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Arrange
    await loginPage.goto();

    // Act
    await loginPage.login('locked_out_user', 'secret_sauce');

    // Assert
    await expect(loginPage.getErrorMessage()).toBeVisible();
    await expect(loginPage.getErrorMessage()).toContainText(/locked out/i);
    await expect(page).not.toHaveURL(/.*inventory/);
  });

  test('Negative login with empty password shows error message', async ({ page }) => {
    const loginPage = new LoginPage(page);

    // Arrange
    await loginPage.goto();

    // Act
    await loginPage.login(process.env.username1!, '');

    // Assert
    await expect(loginPage.getErrorMessage()).toBeVisible();
  });
});
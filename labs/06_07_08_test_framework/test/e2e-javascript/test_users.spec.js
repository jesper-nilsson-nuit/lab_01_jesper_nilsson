import { HomePage } from '../../models/javascript/e2e/home.js';
import { SignupPage } from '../../models/javascript/e2e/signup.js';
import { UserPage } from '../../models/javascript/e2e/user.js';
import { UserAPI } from '../../models/javascript/api/user.js';
import { test, expect } from '../fixtures/e2e-fixtures.js';
import { generateStringWithPrefix } from '../../libs/utils.js';

const BASE_URL = 'http://localhost:8000';

test("Signup as a new user", async ({ page }) => {

    // Arrange
    const username = generateStringWithPrefix('user_');
    const password = generateStringWithPrefix('pass_');

    const homePage = new HomePage(page);
    await homePage.navigate();
    await homePage.goToSignup();

    const signupPage = new SignupPage(page);

    // Act — wait for the signup request to finish
    await Promise.all([
        page.waitForResponse(r => r.url().endsWith('/signup') && r.status() === 200),
        signupPage.signup(username, password),
    ]);

    await signupPage.goToHome();
    await homePage.login(username, password);

    // Assert
    await expect(page.getByText(`Welcome, ${username}`)).toBeVisible();

});

test("Login as an existing user", async ({ page }) => {
    
    // Arrange
    const userApi = new UserAPI(BASE_URL);
    const username = generateStringWithPrefix("user_");
    const password = generateStringWithPrefix("pass_");
    const signupResponse = await userApi.signup(username, password);
    expect(signupResponse.ok).toBeTruthy();
    const home_page = new HomePage(page);
    
    // Act
    await home_page.navigate();
    await home_page.login(username, password);
    await expect(page.getByText(`Welcome, ${username}`)).toBeVisible();
    await expect(page.locator('h3:has-text("Your Products")')).toBeVisible();
    
});

test('Assign product to user', async ({ userPage, tempProduct }) => {
    // Act
    await userPage.assignProductToUser(tempProduct);

    // Assert
    await expect(userPage.userProducts.filter({ hasText: tempProduct })).toBeVisible();
});

test('Unassign product from user', async ({ userPage, tempProduct }) => {
    // Arrange: make sure the product is assigned first
    await userPage.assignProductToUser(tempProduct);
    await expect(userPage.userProducts.filter({ hasText: tempProduct })).toBeVisible();

    // Act
    await userPage.unassignProductFromUser(tempProduct);

    // Assert
    await expect(userPage.userProducts.filter({ hasText: tempProduct })).not.toBeVisible();
});
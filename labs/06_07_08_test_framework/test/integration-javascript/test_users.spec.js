import { UserAPI } from '../../models/javascript/api/user';
import { generateStringWithPrefix } from '../../libs/utils';
import { test, expect } from '../fixtures/api-fixtures.js';

const BASE_URL = 'http://localhost:8000';

// # Given I am a new potential customer​
// # When I signup in the app​
// # Then I should be able to log in with my new user
test('Signup new user', async () => {

    // Arrange
    const username = generateStringWithPrefix();
    const password = generateStringWithPrefix("pass_");
    const userApi = new UserAPI(BASE_URL);

    // Act
    const signupResponse = await userApi.signup(username, password);
    expect(signupResponse.ok).toBeTruthy();
    const loginResponse = await userApi.login(username, password);
    expect(loginResponse.ok).toBeTruthy();

});

// # Given I am an authenticated user​
// # When I log in into the application​
// # Then I should see all my products
test('Login as user', async ({ user }) => {
    
    // Act
    const userProfileResponse = await user.getUserProfile();
    const userProfile = await userProfileResponse.json();
    const products = userProfile.products;

    // Assert
    expect(userProfileResponse.ok).toBeTruthy();
    expect(Array.isArray(userProfile.products)).toBeTruthy();

});

// Given I am an authenticated user
// When I assign a product to my cart
// Then the number of products in my cart should increase
test('Assign product to user', async ({ tempUser, tempProduct }) => {

    // Arrange
    const numOfProductsBefore = await tempUser.numOfUserProducts();

    // Act
    const assignProductResponse = await tempUser.assignProductToUser(tempProduct);

    // Assert
    expect(assignProductResponse.ok).toBeTruthy();
    expect(await tempUser.numOfUserProducts()).toBe(numOfProductsBefore + 1);

    // Cleanup
    await tempUser.unassignProductFromUser(tempProduct);
    
});

// Given I am an authenticated user
// When I unassign a product from my cart
// Then the number of products in my cart should decrease
test('Unassign product from user', async ({ tempUser, tempProduct }) => {

    // Arrange
    await tempUser.assignProductToUser(tempProduct);
    const numOfProductsBefore = await tempUser.numOfUserProducts();

    // Act
    const unassignProductResponse = await tempUser.unassignProductFromUser(tempProduct);

    // Assert
    expect(unassignProductResponse.ok).toBeTruthy();
    expect(await tempUser.numOfUserProducts()).toBe(numOfProductsBefore - 1);
    
});
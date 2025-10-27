import { AdminPage } from '../../models/javascript/e2e/admin.js';
import { test, expect } from '../fixtures/e2e-fixtures.js';
import { generateStringWithPrefix } from '../../libs/utils.js';

test("Add product to catalog", async ({ adminPage }) => {

    // Arrange
    const productName = generateStringWithPrefix("product_");
    await expect(adminPage.adminProducts.first()).toBeVisible();

    // Act
    await adminPage.createProduct(productName);
    const newProduct = adminPage.adminProducts.filter({ hasText: productName });

    // Assert
    await expect(newProduct).toHaveCount(1);

    // Cleanup
    await adminPage.deleteProductByName(productName);

});

test("Remove product from catalog", async ({ adminPage, tempProduct }) => {

    // Arrange
    await expect(adminPage.adminProducts.first()).toBeVisible();

    // Act
    await adminPage.deleteProductByName(tempProduct);
    const newProduct = adminPage.adminProducts.filter({ hasText: tempProduct });

    // Assert
    await expect(newProduct).toHaveCount(0);
    
});
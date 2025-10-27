import { AdminAPI } from '../../models/javascript/api/admin';
import { generateStringWithPrefix } from '../../libs/utils';
import { test, expect } from '../fixtures/api-fixtures.js';


const BASE_URL = 'http://localhost:8000';

// # Given I am an admin user​
// # When I add a product to the catalog​
// # Then The product is available to be used in the app
test('Add product to catalog', async ({ admin }) => {

  // Arrange
  const product = generateStringWithPrefix('product');
  expect(await admin.getProductId(product)).toBeNull();

  // Act
  const createResponse = await admin.createProduct(product);

  // Assert
  expect(createResponse.ok).toBeTruthy();
  expect(await admin.getProductId(product)).not.toBeNull();

  // Cleanup
  await admin.deleteProductByName(product).catch(() => {});

});

// # Given I am an admin user​
// # When I remove a product from the catalog​
// # Then The product should not be listed in the app to be used
test('Delete product from catalog', async ({ admin, tempProduct }) => {

  // Arrange
  expect(await admin.getProductId(tempProduct)).not.toBeNull();

  // Act
  const deleteResponse = await admin.deleteProductByName(tempProduct);

  // Assert
  expect(deleteResponse.ok).toBeTruthy();
  expect(await admin.getProductId(tempProduct)).toBeNull();

});
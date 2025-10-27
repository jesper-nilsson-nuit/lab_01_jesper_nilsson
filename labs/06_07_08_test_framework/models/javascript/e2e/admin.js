export class AdminPage {

    constructor (page) {
        this.page = page;
        this.adminInputProductname = page.getByPlaceholder("Product Name");
        this.adminButtonCreateProduct = page.getByRole("button", { name: "Create Product" });
        this.adminProducts = page.locator('.product-item');
        this.adminButtonDeleteProduct = page.getByRole("button", { name: "Delete" });
    }

    async getCurrentProductCount() {
        return this.adminProducts.count();
    }

    async createProduct(product) {
        await this.adminInputProductname.fill(product);
        await this.adminButtonCreateProduct.click();
    }

    async deleteProductByName(product) {
        const productToDelete = this.adminProducts.filter({hasText: product});
        await productToDelete.getByRole("button", {name: "Delete"}).click();
    }
}
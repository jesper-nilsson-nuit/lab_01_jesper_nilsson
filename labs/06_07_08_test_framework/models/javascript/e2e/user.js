export class UserPage {
    constructor(page) {
        this.page = page;
        this.userWelcomeMessage = page.getByText("Welcome");
        this.userProductsTitle = page.getByText("Your products:");
        this.userProducts = page.locator("div[style*='display: grid'] > div");
        this.userAssignProductButton = page.getByRole("button", { name: "Add product" });
        this.userCloseAssignWindowButton = page.getByRole("button", { name: "Close" });
    }

    getUserProducts() {
        return this.userProducts;
    }

    async assignProductToUser(productName) {
        await this.userAssignProductButton.click();
        await this.page.getByRole('list').waitFor({ state: 'visible' }).catch(() => {});
        const product = this.page.locator("li", {hasText: productName});
        await product.getByRole("button", { name: "Add"}).click();
        await this.userCloseAssignWindowButton.click();
    }

    async unassignProductFromUser(productName) {
        await this.userProducts.filter({ hasText: productName}).getByRole("button", { name: "Delete"}).click();
    }
}
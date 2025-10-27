const BASE_URL = "http://localhost:5173/";

export class HomePage {
    constructor(page) {
        this.page = page;
        this.loginHeaderMainTitle = page.getByText("Nackademin Course App");
        this.loginInputUsername = page.getByPlaceholder("Username");
        this.loginInputPassword = page.getByPlaceholder("Password");
        this.loginButtonLogin = page.locator("button.button-primary");
        this.loginLabelHaveAccount = page.getByText("Don't have an account?");
        this.loginButtonSignup = page.locator("#signup");
    }

    async navigate() {
        await this.page.goto(BASE_URL);
    }

    async login(username, password) {
        await this.loginInputUsername.fill(username);
        await this.loginInputPassword.fill(password);
        await this.loginButtonLogin.click();
    }

    async adminLogin() {
        return this.login("admin", "admin");        
    }

    async goToSignup() {
        await this.loginButtonSignup.click();
    }
}
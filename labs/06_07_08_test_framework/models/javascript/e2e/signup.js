export class SignupPage {
    constructor(page) {
        this.page = page;
        this.signupInputUsername = page.getByPlaceholder("Username");
        this.signupInputPassword = page.getByPlaceholder("Password");
        this.signupButtonSignup = page.locator("button.button-primary");
        this.signupButtonLogin = page.locator("button.btn-blue");
    }

    async signup(username, password) {
        await this.signupInputUsername.fill(username);
        await this.signupInputPassword.fill(password);
        await this.signupButtonSignup.click();
    }

    async goToHome() {
        await this.signupButtonLogin.click();
    }
}
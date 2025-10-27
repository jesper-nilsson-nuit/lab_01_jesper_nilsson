import { BaseAPI } from "./base.js"

export class UserAPI extends BaseAPI {

    async signup(username, password) {
        const body = { "username": username, "password": password};
        return fetch(`${this.baseUrl}/signup`, {
            method: "POST",
            headers: this.headers,
            body: JSON.stringify(body),
        });
    }

    async getUserProfile() {
        return fetch(`${this.baseUrl}/user`, {
            headers: this.headers,
        });
    }

    async getUserProducts() {
        const userProfile = await this.getUserProfile();
        const data = await userProfile.json();
        return data.products || [];
    }

    async numOfUserProducts() {
        return (await this.getUserProducts()).length;
    }

    async assignProductToUser(productName) {
        const productId = await this.getProductId(productName);
        return fetch(`${this.baseUrl}/user/product/${productId}`, {
            method: "POST",
            headers: this.headers,
        });
    }

    async unassignProductFromUser(productName) {
        const productId = await this.getProductId(productName);
        return fetch(`${this.baseUrl}/user/product/${productId}`, {
            method: "DELETE",
            headers: this.headers,
        });
    }

}
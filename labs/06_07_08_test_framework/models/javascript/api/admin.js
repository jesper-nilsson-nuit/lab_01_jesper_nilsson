import { BaseAPI } from "./base.js"

export class AdminAPI extends BaseAPI {

    async getCurrentProductCount(){
        const response = await fetch(`${this.baseUrl}/products`,  {
            headers: this.headers,
        });
        const products = await response.json();
        const  numberOfProducts = products.length;
        return numberOfProducts
    }

    async createProduct(productName){
        const body = {"name": productName};
        return fetch(`${this.baseUrl}/product`, {
            method: "POST",
            headers: this.headers,
            body: JSON.stringify(body),
        });
    }

    async deleteProductByName(productName){
        const productId = await this.getProductId(productName)
        return fetch(`${this.baseUrl}/product/${productId}`, {
            method: "DELETE",
            headers: this.headers,
        });
    }
}
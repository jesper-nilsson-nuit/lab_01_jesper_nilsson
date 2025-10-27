// Base class providing shared auth logic for UserAPI and AdminAPI
export class BaseAPI {
    constructor(baseUrl) {
        this.baseUrl = baseUrl;
        this.token = '';
    }

    // Fresh headers based on current token
    get headers() {
        const headers = { 'Content-Type': 'application/json' };
        if (this.token) headers['Authorization'] = `Bearer ${this.token}`;
        return headers;
    }

    async login(username, password) {
        const body = { username, password };
        const response = await fetch(`${this.baseUrl}/login`, {
        method: 'POST',
        headers: this.headers,
        body: JSON.stringify(body),
        });

        const data = await response.json();     // <-- await first
        this.token = data.access_token;         // <-- then read the property
        return response;
    }

    // Helper function to get product ID by supplied name
    async getProductId(productName) {
        const response = await fetch(`${this.baseUrl}/products`, {
            headers: this.headers,
        });
        const products = await response.json();

        const product = products.find(p => p.name === productName);
        return product ? product.id : null;
    }
}

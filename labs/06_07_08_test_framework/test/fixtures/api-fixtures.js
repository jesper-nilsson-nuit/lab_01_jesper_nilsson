import { test as base, expect } from '@playwright/test';
import { AdminAPI } from '../../models/javascript/api/admin';
import { UserAPI } from '../../models/javascript/api/user';
import { generateStringWithPrefix } from '../../libs/utils';

const BASE_URL = 'http://localhost:8000';

export const test = base.extend({
    // Login as admin
    admin: async ({}, use) => {
        const admin = new AdminAPI(BASE_URL);
        const res = await admin.login('admin', 'admin');
        expect(res.ok).toBeTruthy();
        await use(admin);
    },
    // Login as user
    user: async ({}, use) => {
        const user = new UserAPI(BASE_URL);
        const res = await user.login('user_account', 'user_pass');
        expect(res.ok).toBeTruthy();
        await use(user);
    },
    // Auto-create a product for the test and auto-delete after
    tempProduct: async ({ admin }, use) => {
        const product = generateStringWithPrefix('product');
        const create = await admin.createProduct(product);
        expect(create.ok).toBeTruthy();

        try {
            await use(product); // <-- test uses the product
        } finally {
            // best-effort cleanup
            try { await admin.deleteProductByName(product); } catch {}
        }
    },
    tempUser: async ({}, use) => {
        const user = new UserAPI(BASE_URL);
        const username = generateStringWithPrefix('user');
        const password = generateStringWithPrefix('pass_');
        const signup = await user.signup(username, password);
        expect(signup.ok).toBeTruthy();
        const login = await user.login(username, password);
        expect(login.ok).toBeTruthy();

        // give the test the ready-to-use client
        try { 
            await use(user);
        } finally {
            // temp cleanup, API does not support this yet
            try { await user.deleteSelf?.(); } catch {}
        }
    },
});

export { expect };

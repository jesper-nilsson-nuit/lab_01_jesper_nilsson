import { test as base, expect } from '@playwright/test';
import { HomePage } from '../../models/javascript/e2e/home.js';
import { AdminPage } from '../../models/javascript/e2e/admin.js';
import { UserPage } from '../../models/javascript/e2e/user.js';
import { AdminAPI } from '../../models/javascript/api/admin.js';
import { UserAPI } from '../../models/javascript/api/user.js';
import { generateStringWithPrefix } from '../../libs/utils.js';

const BASE_URL = process.env.BACKEND_URL ?? 'http://localhost:8000';
const FRONTEND_URL = process.env.FRONTEND_URL ?? 'http://localhost:5173/';

export const test = base.extend({
    // Login as admin via API
    adminApi: async ({}, use) => {
        const api = new AdminAPI(BASE_URL);
        const res = await api.login('admin', 'admin');
        expect(res.ok).toBeTruthy();
        await use(api);
    },

    // Admin page injected with token
    adminPage: async ({ page, adminApi }, use) => {
        await page.addInitScript(token => {
        window.localStorage.setItem('token', token);
        }, adminApi.token);

        await page.goto(FRONTEND_URL);
        const admin = new AdminPage(page);
        await use(admin);
    },

    // Per-test user created via API, logged in (has token)
    tempUser: async ({}, use) => {
        const userApi = new UserAPI(BASE_URL);
        const username = generateStringWithPrefix('user_');
        const password = generateStringWithPrefix('pass_');
        const s = await userApi.signup(username, password);
        expect(s.ok).toBeTruthy();
        const l = await userApi.login(username, password);
        expect(l.ok).toBeTruthy();

        try {
        await use({ userApi, username, password });
        } finally {
        // If you have a delete endpoint, call it here:
        try { await userApi.deleteSelf?.(); } catch {}
        }
    },

    // Fast product fixture via API
    tempProduct: async ({ adminApi }, use) => {
        const name = generateStringWithPrefix('product_');
        const res = await adminApi.createProduct(name);
        expect(res.ok).toBeTruthy();
        try { await use(name); } finally { try { await adminApi.deleteProductByName(name); } catch {} }
    },

    // UserPage with token injection (skip UI login when not testing it)
    userPage: async ({ page, tempUser }, use) => {
        await page.addInitScript((token) => localStorage.setItem('token', token), tempUser.userApi.token);
        await page.goto(FRONTEND_URL);
        await use(new UserPage(page));
    },


});

export { expect };
import { test as base, expect } from '@playwright/test';
import { baseURL, loadCredentials } from '../configs/environment.js';
import { applyAuthToLocalStorage, login } from '../helpers/auth.js';

export const test = base.extend({
  authedPage: async ({ request, page }, use) => {
    const auth = await login(request, loadCredentials());
    await applyAuthToLocalStorage(page, auth, baseURL);
    await use(page);
  },
});

export { expect };
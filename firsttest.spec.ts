import { test } from '@playwright/test';
import { LoginPage } from '../tests/Pages/LoginPage';

test('Login Test', async ({ page }) => {
    const loginPageObj = new LoginPage(page);
    await loginPageObj.navigateToLoginPage();
    await loginPageObj.login('standard_user', 'secret_sauce');
    await page.pause();
})
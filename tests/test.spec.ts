import test from '@playwright/test';
import { GmailLogin } from '../tests/Pages/GmailLogin';

test('Gmail Login Test', async ({ page }) => {
    const gmailLoginObj = new GmailLogin(page);
    await gmailLoginObj.navigateToLoginPage();
    await gmailLoginObj.login('rajur193@gmail.com');
    await page.pause();
});
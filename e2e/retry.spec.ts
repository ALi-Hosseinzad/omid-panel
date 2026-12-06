import { expect, test, type Page } from '@playwright/test';

import { changeInitialAdminPassword, completeMockOtp } from './helpers/auth';

/** درخواست بعدی این آدرس‌ها در ماک یک بار ۵۰۰ می‌گیرد (handlers/failOnce) */
const failOnce = (page: Page, ...paths: string[]) =>
  page.evaluate((list) => localStorage.setItem('mock-fail-once', list.join(',')), paths);

const login = async (page: Page) => {
  await page.goto('/login');
  await page.getByLabel('نام کاربری').fill('admin');
  await page.getByLabel('رمز عبور').fill('admin');
  await page.getByLabel('کد امنیتی').fill('24125');
  await page.getByRole('button', { name: /ورود/ }).click();
  await changeInitialAdminPassword(page);
  await completeMockOtp(page);
  await expect(page.getByRole('navigation')).toBeVisible();
};

const retryButton = (page: Page) => page.getByRole('button', { name: /تلاش مجدد/ });

test('menu error shows only a retry button, then the layout', async ({ page }) => {
  await page.goto('/login');
  await failOnce(page, 'Authentication/MainMenu');
  await page.getByLabel('نام کاربری').fill('admin');
  await page.getByLabel('رمز عبور').fill('admin');
  await page.getByLabel('کد امنیتی').fill('24125');
  await page.getByRole('button', { name: /ورود/ }).click();
  await changeInitialAdminPassword(page);
  await completeMockOtp(page);

  await expect(retryButton(page)).toBeVisible();
  await expect(page.getByRole('navigation')).toHaveCount(0);
  await retryButton(page).click();
  await expect(page.getByRole('navigation')).toBeVisible();
});

test('users table retries the failed service', async ({ page }) => {
  await login(page);

  await failOnce(page, 'UserManagement/PanelUsers');
  await page.locator('nav a[href="/users"]').click();
  await expect(retryButton(page).first()).toBeVisible({ timeout: 20_000 });
  await retryButton(page).first().click();
  await expect(page.getByRole('cell', { name: 'admin', exact: true })).toBeVisible();
});

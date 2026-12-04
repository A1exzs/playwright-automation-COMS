const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ModuleTwoPage } = require('../pages/ModuleTwoPage');
const { user } = require('../utils/testData');

test.describe('Module 2 - Flood News', () => {
  let news;

  test.beforeEach(async ({ page }) => {
    await new LoginPage(page).login(user.username, user.password);
    news = new ModuleTwoPage(page);
    await news.goto();
  });

  test('flood news page shows heading and filter notice', async ({ page }) => {
    await expect(page).toHaveURL(/FloodNews/);
    await expect(news.heading).toBeVisible();
    await expect(news.filterNotice).toBeVisible();
  });

  test('article count summaries are displayed', async () => {
    await expect(news.last24h).toBeVisible();
    await expect(news.last7d).toBeVisible();
  });

  test('articles link out to their source', async () => {
    await expect(news.readLinks.first()).toBeVisible();
  });

  test('source filter and refresh controls are available', async () => {
    await expect(news.sourceFilter).toBeVisible();
    await expect(news.refreshButton).toBeVisible();
    await news.refreshButton.click();
    await expect(news.updatedLabel.first()).toBeVisible();
  });
});
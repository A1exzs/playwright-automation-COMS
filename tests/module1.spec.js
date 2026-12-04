const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { ModuleOnePage } = require('../pages/ModuleOnePage');
const { user } = require('../utils/testData');

test.describe('Module 1 - Alerts', () => {
  let alerts;

  test.beforeEach(async ({ page }) => {
    await new LoginPage(page).login(user.username, user.password);
    alerts = new ModuleOnePage(page);
    await alerts.goto();
  });

  test('alerts page shows heading, filters and table', async ({ page }) => {
    await expect(page).toHaveURL(/Alerts/);
    await expect(alerts.heading).toBeVisible();
    await expect(alerts.statusFilter).toBeVisible();
    await expect(alerts.severityFilter).toBeVisible();
    await expect(alerts.table).toBeVisible();
  });

  test('results summary is displayed', async () => {
    await expect(alerts.resultsInfo).toBeVisible();
  });

  test('filtering by Critical severity hides High alerts', async () => {
    await alerts.filterBySeverity('Critical');
    await expect(alerts.criticalBadges.first()).toBeVisible();
    await expect(alerts.highBadges).toHaveCount(0);
  });

  test('refresh keeps the alerts table visible', async () => {
    await alerts.refreshButton.click();
    await expect(alerts.table).toBeVisible();
  });
});

class ModuleOnePage {
  constructor(page) {
    this.page = page;

    this.heading = page.getByRole('heading', {
      name: 'Obstruction Alerts'
    });

    // Select the Status and Severity dropdowns
    this.statusFilter = page.locator('select').nth(0);
    this.severityFilter = page.locator('select').nth(1);

    this.filterButton = page.getByText('Filter', {
      exact: true
    });

    this.refreshButton = page.getByText('Refresh', {
      exact: true
    });

    this.table = page.getByRole('table');

    this.resultsInfo = page.getByText(/Showing .* alert/);

    this.criticalBadges = page.getByText('Critical', {
      exact: true
    });

    this.highBadges = page.getByText('High', {
      exact: true
    });
  }

  async goto() {
    await this.page.goto('/Alerts');
  }

  async filterBySeverity(level) {
    await this.severityFilter.selectOption({
      label: level
    });

    await this.filterButton.click();
  }
}

module.exports = { ModuleOnePage };

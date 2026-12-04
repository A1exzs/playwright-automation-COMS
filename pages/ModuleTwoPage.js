
class ModuleTwoPage {
  constructor(page) {
    this.page = page;

    this.heading = page.getByRole('heading', {
      name: 'Flood News'
    }).first();

    this.filterNotice = page.getByText('Strictly filtered.');

    this.sourceFilter = page.getByRole('combobox');

    this.refreshButton = page.getByText('Refresh', {
      exact: true
    });

    this.last24h = page.getByText(/last 24 hours/i);

    this.last7d = page.getByText(/last 7 days/i);

    this.readLinks = page.getByRole('link', {
      name: /Read on /
    });

    this.updatedLabel = page.getByText(/Updated/i);
  }

  async goto() {
    await this.page.goto('/FloodNews');
  }
}

module.exports = { ModuleTwoPage };

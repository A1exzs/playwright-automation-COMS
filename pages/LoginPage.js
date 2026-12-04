class LoginPage {
  constructor(page) {
    this.page = page;
    this.username = page.getByLabel('Username / Email');
    this.password = page.locator('input[type="password"]');
    this.signInButton = page.getByRole('button', { name: 'Sign In' });
  }
  async goto() { await this.page.goto('/Account/Login'); }
  async login(user, pass) {
    await this.goto();
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.signInButton.click();
    await this.page.waitForURL(/Dashboard/);
  }
}
module.exports = { LoginPage };
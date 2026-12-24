export class LoginPage {
  constructor(page) {
    // Store the Playwright page so this class can perform actions.
    this.page = page;

    // Create each locator once so tests do not repeat selector details.
    this.username = page.getByPlaceholder('Username');
    this.password = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
  }

  async login(username, password) {
    // A page method groups several actions into one reusable login step.
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }
}

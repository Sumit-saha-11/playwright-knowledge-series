export class RegisterPage {
  constructor(page) {
    this.page = page;
    this.firstName = page.getByPlaceholder('First Name');
    this.lastName = page.getByPlaceholder('Last Name');
    this.email = page.getByPlaceholder('email@example.com');
    this.phone = page.getByPlaceholder('enter your number');
    this.password = page.locator('#userPassword');
    this.confirmPassword = page.locator('#confirmPassword');
    this.ageCheckbox = page.locator('input[type="checkbox"]');
    this.registerButton = page.locator('#login');
  }

  async open(registerUrl) {
    await this.page.goto(registerUrl);
  }

  async fill(row) {
    await this.firstName.fill(row.firstName);
    await this.lastName.fill(row.lastName);
    await this.email.fill(row.email);
    await this.phone.fill(row.phone);
    await this.password.fill(row.password);
    await this.confirmPassword.fill(row.confirmPassword);
    await this.confirmPassword.press('Tab');

    await this.ageCheckbox.evaluate((checkbox, checked) => {
      checkbox.checked = checked;
      checkbox.dispatchEvent(new Event('input', { bubbles: true }));
      checkbox.dispatchEvent(new Event('change', { bubbles: true }));
    }, row.agree);
  }

  async register() {
    await this.registerButton.evaluate((button) => button.click());
  }
}

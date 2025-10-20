// pages/LoginPage.js
class LoginPage {
  constructor(page) {
    this.page = page;
    this.haveaccountLink = page.getByRole('link', { name: 'Need an account?'}) ;
    this.emailInput = page.getByPlaceholder('Email');
    this.passwordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Sign in' });
    this.errorMessages = this.page.locator('.error-messages li');
  }

  async goto() {
    try {
      await this.page.goto('/login', { waitUntil: 'domcontentloaded' });
    } catch (error) {
      console.error('❌ Error al cargar la página de login:', error);
      throw error;
    }
  }

  async login(email, password) {
    try {
      await this.emailInput.waitFor({ state: 'visible', timeout: 5000 });
      await this.emailInput.fill(email);
      await this.passwordInput.fill(password);
      await this.loginButton.click();
    } catch (error) {
      console.error('❌ Error durante el login:', error);
      throw error;
    }
  }

  async isWelcomeVisible() {
    await this.page.waitForURL('/'); // si redirige al home
  }

  async isWrongUser() {
    await expect(loginPage.errorMessages).toContainText([
      'Email and password must not be empty',
      'Invalid credentials'
    ]);
  }

  async isNeedAccount() {
    await this.haveAccountLink.click();
    await this.page.waitForURL('/register'); // si redirige al registro
  }

  async submitEmptyForm() {
    await this.loginButton.click();
  }

  async submitPartialForm({ email = '', password = '' }) {
    if (email) await this.emailInput.fill(email);
    if (password) await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

}

module.exports = { LoginPage };

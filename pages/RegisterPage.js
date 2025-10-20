class RegisterPage {
  constructor(page) {
    this.page = page;
    this.haveAccountLink = page.getByText('Have an account?');
    this.usernameInput = page.getByPlaceholder('Username');
    this.emailInput = page.getByPlaceholder('Email');
    this.passwordInput = page.getByPlaceholder('Password');
    this.signupButton = page.getByRole('button', { name: 'Sign up' });
    this.wrongUserMessage = page.getByText('Username must not be empty');
    this.wrongEmailMessage = page.getByText('Email must not be empty');
    this.wrongPasswordMessage = page.getByText('Password must be min 3 characters');
    this.userTakenMessage = page.getByText('This username was already taken');
    this.settingsHeader = page.getByRole('heading', { name: 'Your Settings' });
  }

  async goto() {
    try {
      await this.page.goto('/register', { waitUntil: 'domcontentloaded' });
    } catch (error) {
      console.error('❌ Error al cargar la página de registro:', error);
      throw error;
    }
  }

  async register(username, email, password) {
    try {
      await this.usernameInput.waitFor({ state: 'visible', timeout: 5000 });
      await this.usernameInput.fill(username);
      await this.emailInput.fill(email);
      await this.passwordInput.fill(password);
      await this.signupButton.click();
    } catch (error) {
      console.error('❌ Error durante el registro:', error);
      throw error;
    }
  }

  async isHaveAccount() {
    await this.haveAccountLink.click();
    await this.page.waitForURL('/login');
  }

  async isWrongUser() {
    await expect(this.wrongUserMessage).toBeVisible();
  }

  async isWrongEmail() {
    await expect(this.wrongEmailMessage).toBeVisible();
  }

  async isWrongPassword() {
    await expect(this.wrongPasswordMessage).toBeVisible();
  }

  async isUserTaken() {
    await expect(this.userTakenMessage).toBeVisible();
  }

  async isSettings() {
    await expect(this.settingsHeader).toBeVisible();
  }

  async submitEmptyForm() {
    await this.signupButton.click();
  }

  async submitPartialForm({ username = '', email = '', password = '' }) {
    if (username) await this.usernameInput.fill(username);
    if (email) await this.emailInput.fill(email);
    if (password) await this.passwordInput.fill(password);
    await this.signupButton.click();
  }
}

module.exports = { RegisterPage };

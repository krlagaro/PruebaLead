class Header {
  constructor(page) {
    this.page = page;
    this.homeLink = page.getByRole('link', { name: 'Home' });
    this.newArticleLink = page.getByRole('link', { name: 'New Article' });
    this.settingsLink = page.getByRole('link', { name: 'Settings' });
    this.profileLink = (username) =>
      page.getByRole('link', { name: username });
    this.logoutLink = page.getByRole('link', { name: 'Sign out' });
  }

  async goToHome() {
    await this.homeLink.click();
    await this.page.waitForURL('/');
  }

  async goToNewArticle() {
    await this.newArticleLink.click();
    await this.page.waitForURL('/editor');
  }

  async goToSettings() {
    await this.settingsLink.click();
    await this.page.waitForURL('/settings');
  }

  async goToProfile(username) {
    await this.profileLink(username).click();
    await this.page.waitForURL(`/profile/${username}`);
  }

  async logout() {
    await this.logoutLink.click();
    await this.page.waitForURL((url) =>
    url.pathname === '/' || url.pathname === '/login');
  }
}

module.exports = { Header };

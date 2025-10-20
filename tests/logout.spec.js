const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { Header } = require('../pages/Header');
const { generateRandomEmail, captureScreenshot, logStep } = require('../utils/helpers');

test('Logout exitoso redirige y oculta opciones de sesión', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const header = new Header(page);
  
  const email = 'prueba@prueba.com';
  const password = 'prueba123';
  const username = 'prueba';

  logStep('Realizando login como precondición');
  await loginPage.goto();
  await loginPage.login(email, password);

  logStep('Verificando que sesión está activa');
  await expect(header.profileLink(username)).toBeVisible();
  await expect(header.logoutLink).toBeVisible();

  logStep('Ejecutando logout');
  await header.logout();

  logStep('Verificando cierre de sesión');
  await expect(header.logoutLink).toBeHidden();
  await expect(page.getByRole('link', { name: 'Sign in' })).toBeVisible();

  logStep('Capturando evidencia visual');
  await captureScreenshot(page, 'logout-exitoso');
});

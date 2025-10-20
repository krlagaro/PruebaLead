const { test, expect } = require('@playwright/test');
const { RegisterPage } = require('../pages/RegisterPage');
const { SettingsPage } = require('../pages/SettingsPage');
const { Header } = require('../pages/Header');
const { generateRandomEmail, captureScreenshot, logStep } = require('../utils/helpers');

test('Registro con campos vacíos muestra errores', async ({ page }) => {
  const registerPage = new RegisterPage(page);

  await registerPage.goto();
  await registerPage.submitEmptyForm();

  await expect(registerPage.wrongUserMessage).toBeVisible();
  await expect(registerPage.wrongEmailMessage).toBeVisible();
  await expect(registerPage.wrongPasswordMessage).toBeVisible();

  logStep('Capturando evidencia visual');
  await captureScreenshot(page, 'registro-vacíos');
});

test('Registro exitoso con credenciales válidas', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  const settingsPage = new SettingsPage(page);
  const header = new Header(page);
  const email = generateRandomEmail('prueba');
  const password = 'prueba123';
  const username = 'prueba' + Date.now(); 

  logStep('Navegando a la página de login');
  await registerPage.goto();

  logStep('Realizando login');
  await registerPage.register(username, email, password);

  logStep('Verificando ingreso');
  await settingsPage.isVisible();
  await expect(header.homeLink).toBeVisible();
  await expect(header.newArticleLink).toBeVisible();
  await expect(header.settingsLink).toBeVisible();
  await expect(header.profileLink(username)).toBeVisible();

  logStep('Capturando evidencia visual');
  await captureScreenshot(page, 'registro-exitoso');
});

test('Redirección a login desde registro', async ({ page }) => {
  const registerPage = new RegisterPage(page);

  await registerPage.goto();

  await expect(page).toHaveURL(/.*\/register/);
  const loginLink = page.getByRole('link', { name: 'Have an account?' });

  await expect(loginLink).toBeVisible();
  await loginLink.click();

  await expect(page).toHaveURL(/.*\/login/);
});

test('Registro fallido usuario existente', async ({ page }) => {
  const registerPage = new RegisterPage(page);
  const email = generateRandomEmail('prueba');
  const password = 'prueba123';
  const username = 'prueba';

  logStep('Navegando a la página de login');
  await registerPage.goto();

  logStep('Realizando login');
  await registerPage.register(username, email, password);

  logStep('Verificando ingreso');
  await expect(registerPage.userTakenMessage).toBeVisible();

  logStep('Capturando evidencia visual');
  await captureScreenshot(page, 'registro-exitoso');
});

// tests/login.spec.js
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { Header } = require('../pages/Header');
const { captureScreenshot, logStep } = require('../utils/helpers');

test('Login exitoso con credenciales válidas', async ({ page }) => {
  const loginPage = new LoginPage(page);
  const header = new Header(page);
  const email = 'prueba@prueba.com';
  const password = 'prueba123';
  const username = 'prueba';

  logStep('Navegando a la página de login');
  await loginPage.goto();

  logStep('Realizando login');
  await loginPage.login(email, password);

  logStep('Verificando ingreso');
  await expect(page).toHaveURL('/');

  await expect(header.homeLink).toBeVisible();
  await expect(header.newArticleLink).toBeVisible();
  await expect(header.settingsLink).toBeVisible();
  await expect(header.profileLink(username)).toBeVisible();

  logStep('Capturando evidencia visual');
  await captureScreenshot(page, 'login-exitoso');
});

test('Login fallido con campos vacíos y credenciales inválidas', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();

  // 🔹 Paso 1: enviar sin llenar nada
  await loginPage.submitEmptyForm({});
  await expect(loginPage.errorMessages).toContainText('Invalid credentials');
  await captureScreenshot(page, 'login-campos-vacios');

  // 🔹 Paso 2: enviar un dato a la vez
  await loginPage.submitPartialForm('prueba',{});
  await expect(loginPage.errorMessages).toContainText('Invalid credentials');
  await captureScreenshot(page, 'login-campos-vacios');
  await loginPage.submitPartialForm({},'prueba');
  await expect(loginPage.errorMessages).toContainText('Invalid credentials');
  await captureScreenshot(page, 'login-campos-vacios');

  // 🔹 Paso 3: enviar credenciales inválidas
  await loginPage.login('usuario@invalido.com', 'claveIncorrecta');
  await expect(loginPage.errorMessages).toContainText('User not found');
  await captureScreenshot(page, 'login-credenciales-invalidas');
});

test('Redirección a registro desde login', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.goto();

  await expect(page).toHaveURL(/.*\/login/);
  const registerLink = page.getByRole('link', { name: 'Need an account?' });

  await expect(registerLink).toBeVisible();
  await registerLink.click();

  await expect(page).toHaveURL(/.*\/register/);
});
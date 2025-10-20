const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  retries: 1,
  outputDir: 'test-results',  
  use: {
    baseURL: 'https://realworldsharp-a3fqa4fqffehfnh8.canadacentral-01.azurewebsites.net/',
    headless: false,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'retain-on-failure',
    actionTimeout: 5000,
  },
});

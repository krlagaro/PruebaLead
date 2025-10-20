// utils/helpers.js
const fs = require('fs');
const path = require('path');

function generateRandomEmail() {
  const timestamp = Date.now();
  return `user${timestamp}@example.com`;
}

function captureScreenshot(page, name) {
  const folder = path.join(__dirname, '../evidencias');
  if (!fs.existsSync(folder)) fs.mkdirSync(folder);
  return page.screenshot({ path: `${folder}/${name}.png`, fullPage: true });
}

function logStep(message) {
  console.log(`🟢 ${message}`);
}

module.exports = {
  generateRandomEmail,
  captureScreenshot,
  logStep,
};

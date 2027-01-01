const { defineConfig } = require('@playwright/test');
const path = require('path');

const port = process.env.PORT || '3000';
const evidenceDir = process.env.EVIDENCE_DIR && path.resolve(process.env.EVIDENCE_DIR);
const reporters = [['list'], ['junit', { outputFile: evidenceDir ? path.join(evidenceDir, 'junit.xml') : 'results.xml' }]];
if (evidenceDir) reporters.push(['html', { outputFolder: path.join(evidenceDir, 'playwright-report'), open: 'never' }]);

module.exports = defineConfig({
  testDir: './tests',
  timeout: 30000,
  reporter: reporters,
  outputDir: evidenceDir ? path.join(evidenceDir, 'test-results') : 'test-results',
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    headless: true,
    screenshot: evidenceDir ? 'only-on-failure' : 'off',
    trace: evidenceDir ? 'retain-on-failure' : 'off'
  },
  webServer: {
    command: 'npm start',
    url: `http://127.0.0.1:${port}/api/health`,
    reuseExistingServer: !process.env.CI
  }
});

import { defineConfig, devices } from '@playwright/test';
import { off } from 'node:cluster';

/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({

  // tempo máximo para cada teste completo (30 segundos é o padrão) 
  timeout: 60_000,

  // tempo máximo para cada assertion/verificação: tovisbible(), tohaveText(), tohaveValue(), etc. (5 segundos é o padrão) 
  expect: {
    timeout: 5_000,// não vale a pena , pode deixar teste muito lento. Usar timeout explicito.
  },

  testDir: './playwright/e2e',

  reporter: 'html',

  use: {

    trace: 'on',

    //tempo máximo para ações interativas como click (), fill()
    // quando o valor é zero, herda o timeout geral / do teste copleto
    actionTimeout: 5_000, // padrão vem zero

    // tempo máximo para navegações como goto(), waitforurl()
     // quando o valor é zero, herda o timeout geral / do teste copleto
    navigationTimeout: 10_000 // por padrão vem zero
      
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

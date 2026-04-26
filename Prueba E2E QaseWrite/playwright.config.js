import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: 0,

  reporter: [
    ['list'],
    [
      'playwright-qase-reporter',
      {
        mode: 'testops',
        debug: true,
        testops: {
          api: {
            token: 'caf035b36268b9b55566d56cdb5720e2304400ac24cc60e75141daf812c3647c',
          },
          project: 'PEECINAQ', // SOLO el código
          uploadAttachments: true,
          run: {
            complete: true,
          },
        },
      },
    ],
  ],

  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
});
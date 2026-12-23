import { defineConfig } from '@playwright/test';

// Tests run against `wrangler dev`, which applies the same headers, redirects and 404 rules
// as Cloudflare. Run `npm run build` first.
export default defineConfig({
  testDir: 'tests',
  testMatch: '*.spec.ts',
  fullyParallel: true,
  forbidOnly: Boolean(process.env['CI']),
  retries: process.env['CI'] ? 1 : 0,
  use: { baseURL: 'http://localhost:8788', trace: 'on-first-retry' },
  webServer: {
    command: 'npm run preview',
    url: 'http://localhost:8788',
    reuseExistingServer: !process.env['CI'],
  },
});

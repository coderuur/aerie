import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://coderuur.github.io',
  base: process.env.GITHUB_ACTIONS ? '/flasheagle' : '/',
  output: 'static',
  build: {
    assets: '_astro',
  },
  security: {
    csp: {
      algorithm: 'SHA-256',
      directives: [
        "default-src 'self'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'none'",
        "object-src 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ],
      styleDirective: {
        resources: ["'self'", { resource: "'unsafe-inline'", kind: 'attribute' }],
      },
    },
  },
});

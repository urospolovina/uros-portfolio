# urospolovina.com

The personal professional website of Uros Polovina, in English and Serbian.

It is a static site built with Astro, TypeScript and Tailwind CSS, and hosted on Cloudflare Workers static assets. Pages contain no client-side JavaScript.

## Commands

Requires Node.js 22.23.4 or newer.

| Command             | What it does                                                          |
| ------------------- | --------------------------------------------------------------------- |
| `npm ci`            | Install dependencies                                                  |
| `npm run dev`       | Start a development server                                            |
| `npm run build`     | Build the site into `dist/`                                           |
| `npm run preview`   | Serve `dist/` with Cloudflare's headers, redirects and 404 rules      |
| `npm run check`     | Run everything CI runs                                                |
| `npm run test:dist` | Check SEO, links and structured data in `dist/`                       |
| `npm test`          | Check accessibility, layout and navigation in a browser               |
| `npm run images`    | Redraw social images and icons from the built pages, then build again |

The first browser test run needs `npx playwright install chromium`.

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Changing content](docs/CONTENT_MANAGEMENT.md)
- [Deployment](docs/DEPLOYMENT.md)
- [SEO and AI search](docs/SEO_GEO_STRATEGY.md)
- [Security and privacy](docs/SECURITY_PRIVACY.md)
- [Content review](docs/CONTENT_REVIEW.md)
- [Test results](docs/QA_REPORT.md)
- [Post-launch checklist](docs/POST_LAUNCH_CHECKLIST.md)

The Archivo typeface in `src/assets/fonts` is licensed under the SIL Open Font License.

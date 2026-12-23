# Architecture

Every page is plain HTML created at build time. Cloudflare serves the files, and no server code runs.

## Where things live

| Path                      | Contents                                                                   |
| ------------------------- | -------------------------------------------------------------------------- |
| `src/data/profile.ts`     | Facts shared by both languages: dates, links, email, optional CV and photo |
| `src/i18n/en.ts`, `sr.ts` | All page wording, search titles and descriptions                           |
| `src/i18n/types.ts`       | The shape both language files must follow                                  |
| `src/content/projects/`   | Case studies in Markdown, one folder per language                          |
| `src/content/insights/`   | Articles in Markdown                                                       |
| `src/content.config.ts`   | Rules that case studies and articles must meet                             |
| `src/config/crawlers.ts`  | robots.txt policy                                                          |
| `src/lib/schema.ts`       | Structured data                                                            |
| `src/lib/llms.ts`         | `llms.txt` and `llms-full.txt`                                             |
| `src/layouts/Base.astro`  | Document head, header, footer, breadcrumbs                                 |
| `src/pages/[...locale]/`  | One file per page, used for both languages                                 |
| `src/styles/global.css`   | Colors, type and shared styles                                             |
| `public/_headers`         | Security and cache headers                                                 |
| `wrangler.jsonc`          | Cloudflare settings                                                        |

## Decisions

**Workers static assets instead of Pages.** Cloudflare [recommends Workers for new projects](https://developers.cloudflare.com/workers/best-practices/workers-best-practices/) and puts new features there. The site has no Worker script, so it is still only static files. The same `dist/` folder would also work on Pages.

**One page file for both languages.** `[...locale]` builds `/about/` and `/sr/about/` from the same file. A missing translation is a type error, so the languages cannot drift apart unnoticed.

**No client-side JavaScript.** The phone menu is a native [popover](https://developer.mozilla.org/en-US/docs/Web/API/Popover_API), and the color theme follows the visitor's system setting. This allows a Content-Security-Policy that blocks all scripts. A manual theme switch would need a script, so there isn't one.

**The career chart is drawn from the role dates.** `CareerChart.astro` places each role on one time axis. Current roles extend to the month of the last build.

**Fonts are self-hosted.** Archivo is reduced to the characters and widths the site uses: 29 KB for Latin text and 4 KB for č, ć, đ, š and ž. Other characters fall back to a system font.

**Insights stay hidden until they have content.** The section is built, linked and added to the sitemap only for a language with a published article.

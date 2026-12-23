# Test results

Measured on December 23, 2026, on the first complete version. Tests ran in Chromium against `wrangler dev`, which applies Cloudflare's header, redirect and 404 rules on a local machine. **Nothing here was measured on the live domain.**

## Automated checks

| Check                                                                                                                               | Result                            |
| ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------------- |
| Formatting, lint, strict type check                                                                                                 | Pass                              |
| Production build                                                                                                                    | 28 pages, including two 404 pages |
| Titles, descriptions, headings, canonical links, hreflang, links, images, structured data references, sitemap, robots.txt, llms.txt | 13 of 13 tests pass               |
| Accessibility rules (axe, WCAG 2.2 A and AA) on 28 pages, in light and dark                                                         | No violations                     |
| No sideways scrolling and no console errors at 320, 375, 768, 1024, 1440 and 2560 pixels                                            | Pass on 28 pages                  |
| Phone menu by keyboard, skip link, language switch                                                                                  | Pass                              |
| Security headers, trailing-slash redirect, English and Serbian 404 pages                                                            | Pass                              |
| `noindex` on `workers.dev` and not on the production domain (checked by hand)                                                       | Pass                              |
| Insights section with a temporary article (checked by hand, then removed)                                                           | Pass                              |

## Lighthouse

Laboratory results on a local server with simulated network. Real visitors will see different numbers.

| Page                            | Performance | Accessibility | Best practices | SEO | Largest paint | Layout shift | Blocking time |
| ------------------------------- | ----------- | ------------- | -------------- | --- | ------------- | ------------ | ------------- |
| `/` on phone                    | 100         | 100           | 100            | 100 | 0.8 s         | 0            | 0 ms          |
| `/` on desktop                  | 100         | 100           | 100            | 100 | 0.2 s         | 0            | 0 ms          |
| `/experience/` on phone         | 100         | 100           | 100            | 100 | 0.8 s         | 0            | 0 ms          |
| `/sr/projects/pausal/` on phone | 100         | 100           | 100            | 100 | 0.8 s         | 0            | 0 ms          |

The homepage transfers about 51 KB. Interaction to Next Paint and other real-user data will be available in Search Console after launch.

## Dependencies

`npm audit` reports five advisories (two high, three moderate) in one chain: Astro uses `svgo`, which uses `css-select`, `css-what` and `domutils`. They concern processing hostile SVG files at build time. This site does not turn on that feature, and none of the packages reach visitors. The suggested fix is a downgrade to Astro 5, so the packages stay until Astro updates them.

## Not tested

- Links to Bedem.io, UnBag, Pausal.rs and LinkedIn, because the test environment could not reach them
- Safari, Firefox and real phones
- Screen readers. Automated tools find only part of accessibility problems, so this is not a claim of full WCAG compliance
- Google's Rich Results Test and the Schema Markup Validator, which need a public address
- Everything that depends on the live domain: certificate, redirects, email and crawler access

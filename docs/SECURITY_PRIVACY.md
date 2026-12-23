# Security and privacy

The site has no server code, database, accounts, forms, cookies or scripts, so there is little to attack. The main risks are the GitHub and Cloudflare accounts. Protect both with two-factor authentication.

## Headers

Set in `public/_headers` and checked by the browser tests.

| Header                     | Setting                                                                    |
| -------------------------- | -------------------------------------------------------------------------- |
| Content-Security-Policy    | Blocks everything except styles, images, fonts and requests from this site |
| Strict-Transport-Security  | One year, for `urospolovina.com` only                                      |
| X-Content-Type-Options     | `nosniff`                                                                  |
| X-Frame-Options            | `DENY`, for browsers that ignore the CSP rule                              |
| Referrer-Policy            | `strict-origin-when-cross-origin`                                          |
| Permissions-Policy         | Camera, microphone, location, payment and sensors off                      |
| Cross-Origin-Opener-Policy | `same-origin`                                                              |

Strict-Transport-Security leaves out `includeSubDomains` and `preload`. Both affect every subdomain and are slow to undo, so add them only when every subdomain uses HTTPS.

The structured data block is allowed under this policy because browsers do not run it.

## Before adding a third-party service

Web Analytics, embedded video, a form or a booking widget would need:

1. A Content-Security-Policy change. Cloudflare Web Analytics needs `script-src https://static.cloudflareinsights.com` and `connect-src https://cloudflareinsights.com`.
2. An update to the privacy page in both languages, before the service goes live.
3. A change to the test that checks for scripts.

## Public information

- This repository is public. Do not commit drafts, internal company details, personal addresses, phone numbers or credentials, including in documentation and commit messages.
- The contact address on the site will receive some spam. It forwards to a private inbox, which is not published.
- robots.txt does not protect anything. Do not publish what should stay private.

## Privacy considerations

- Cloudflare processes visitor IP addresses as the host. The privacy page says so.
- The privacy page is a plain description of how the site works. It has not been reviewed by a lawyer.

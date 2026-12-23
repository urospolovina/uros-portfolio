# Deployment

The site runs on Cloudflare as a Worker with static assets, named `uros-portfolio`. Settings are in `wrangler.jsonc`.

## Connect GitHub

In the Cloudflare dashboard, open **Workers & Pages**, create an application from the `uros-portfolio` repository, and set:

| Setting           | Value                  |
| ----------------- | ---------------------- |
| Worker name       | `uros-portfolio`       |
| Production branch | `main`                 |
| Build command     | `npm run build`        |
| Deploy command    | `npx wrangler deploy`  |
| Preview builds    | On                     |
| Preview command   | `npx wrangler preview` |

After that, a push to `main` deploys the site, and other branches get their own preview address.

To deploy by hand instead, run `npx wrangler login` once and then `npm run deploy`.

## Review address

Until launch, the site is available only on its `workers.dev` address. `public/_headers` marks that address `noindex`, and canonical links already point to `urospolovina.com`. Preview addresses are public to anyone who has the link. [Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/) can restrict them.

## Launch

Do these in order.

1. **Email.** Check the domain's existing MX records first, because Email Routing replaces the mail service for the domain. Then turn on Email Routing, add the inbox that should receive the mail, confirm it through the message Cloudflare sends, and create the `contact` address. Send a test message.
2. **DNS.** Look at any existing record for `urospolovina.com`. An old record for the same name can block the custom domain.
3. **Domain.** Deploy. `routes` in `wrangler.jsonc` attaches the domain. Cloudflare creates the DNS record and the certificate.
4. **HTTPS.** Turn on **Always Use HTTPS** under SSL/TLS, Edge Certificates.
5. **www.** Add a proxied `AAAA` record for `www` with the value `100::`. Under Rules, create a redirect rule:
   - When: hostname equals `www.urospolovina.com`
   - Then: dynamic redirect to `concat("https://urospolovina.com", http.request.uri.path)`, status 301, preserve query string
6. **Zone settings.** Apply the settings below.
7. **Checks.** Work through [the post-launch checklist](POST_LAUNCH_CHECKLIST.md).

After launch, set `workers_dev` to `false` so that the site has one address. `preview_urls` stays on for branches.

## Zone settings

| Setting                   | Value | Why                                                                                |
| ------------------------- | ----- | ---------------------------------------------------------------------------------- |
| Email Address Obfuscation | Off   | It replaces email links with a script, which the security policy blocks            |
| Rocket Loader             | Off   | It adds a script, and the site has none to speed up                                |
| Bot Fight Mode            | Off   | It adds a script, and WAF rules cannot make exceptions to it. See the SEO document |
| AI crawler access         | Allow | Search, Agents and Training all allowed, matching `src/config/crawlers.ts`         |
| Web Analytics             | Off   | Turning it on needs changes to the security policy and the privacy page            |

These settings apply to the whole domain. Check for other services on it before changing them.

## Go back to an earlier version

In the dashboard, open the Worker's **Deployments** and roll back, or run `npx wrangler rollback`. Then revert the commit on `main`, or the next deployment brings the change back.

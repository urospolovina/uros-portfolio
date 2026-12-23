# Post-launch checklist

## On launch day

- [x] `https://urospolovina.com` opens with a valid certificate
- [x] `http://urospolovina.com` redirects to HTTPS
- [x] `https://www.urospolovina.com/about/` redirects to `https://urospolovina.com/about/`
- [x] A made-up address shows the 404 page, in Serbian under `/sr/`
- [ ] A message to the contact address arrives
- [ ] The email link shows the address in the page source, not `/cdn-cgi/l/email-protection`
- [x] The page source contains no script added by Cloudflare
- [x] The home page response has no `X-Robots-Tag` header
- [ ] `/robots.txt` matches the repository, with nothing added by Cloudflare
- [ ] AI Crawler and Agent access policies are set to Allow
- [ ] `/llms.txt` and `/sitemap-index.xml` open
- [ ] [Rich Results Test](https://search.google.com/test/rich-results) and [Schema Markup Validator](https://validator.schema.org/) accept `/about/` and one case study
- [ ] [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) shows the title and image
- [ ] [PageSpeed Insights](https://pagespeed.web.dev/) for phone and desktop
- [x] `workers_dev` is set to `false`

## In the first week

- [ ] Google Search Console verified and sitemap submitted
- [ ] Bing Webmaster Tools verified and sitemap submitted
- [ ] Website added to the LinkedIn profile
- [ ] Website added to the CV
- [ ] Security Events in Cloudflare show no blocked search or AI crawlers

## Later

- [ ] Approved photograph added
- [ ] Approved CV added
- [ ] Indexing and search performance checked monthly
- [ ] Core Web Vitals checked in Search Console, once there are enough visitors for real-user data
- [ ] First article published

# SEO and AI search

## What each page has

- Its own title, description, canonical link, social image and single main heading
- `hreflang` links between the English and Serbian versions, with English as `x-default`
- Structured data that matches the visible text
- All text in the HTML, with no JavaScript needed to read it

`tests/dist.test.mjs` checks these on every build.

## Identity

The site uses one identity everywhere: `https://urospolovina.com/#person`, named Uros Polovina with Uroš Polovina as the alternate spelling, and linked to the LinkedIn profile. Every page's structured data connects back to it.

| Page         | Structured data                             |
| ------------ | ------------------------------------------- |
| All          | `Person`, `WebSite`, `WebPage` or a subtype |
| All but home | `BreadcrumbList`                            |
| About        | `AboutPage` and `ProfilePage`               |
| Contact      | `ContactPage`                               |
| Projects     | `CollectionPage` with an `ItemList`         |
| Case studies | `CreativeWork`                              |
| Articles     | `BlogPosting`                               |

## Sitemap

`/sitemap-index.xml` lists every indexable page in both languages. The 404 pages and drafts are left out. It has no modification dates, because the build cannot tell a real content change from a rebuild.

## Crawlers

The policy is in `src/config/crawlers.ts` and is published as `/robots.txt`. Purposes below come from the vendors' documentation, read in December 2026.

| Group          | Crawlers                                                     | Policy                       |
| -------------- | ------------------------------------------------------------ | ---------------------------- |
| Web search     | Googlebot, Bingbot, Applebot                                 | Allowed                      |
| AI search      | OAI-SearchBot, Claude-SearchBot, PerplexityBot               | Allowed                      |
| User requests  | ChatGPT-User, Claude-User, Perplexity-User                   | Allowed                      |
| Model training | GPTBot, ClaudeBot, Google-Extended, Applebot-Extended, CCBot | Allowed, with its own switch |

Sources: [OpenAI](https://developers.openai.com/api/docs/bots), [Anthropic](https://support.claude.com/en/articles/8896518), [Perplexity](https://docs.perplexity.ai/docs/resources/perplexity-crawlers.md), [Apple](https://support.apple.com/en-us/119829), [Google](https://developers.google.com/crawling/docs/google-extended).

- OpenAI and Perplexity say their user-request agents may not follow robots.txt.
- Google-Extended and Applebot-Extended are names in robots.txt that control how content is used. They do not visit the site, and blocking them does not affect search.

### Model training

Training is allowed because the goal is to be as discoverable as possible. The trade-off is that text already used for training cannot be taken back, even if the policy changes later. To opt out, set `allowModelTraining` to `false`. That does not affect search or AI search crawlers.

## Cloudflare settings that can block crawlers

robots.txt is only a request. These settings decide what gets through.

| Setting                              | Risk                                                                                                                    | Recommendation                                                  |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------- |
| AI Crawler and Agent access policies | Can block search, agent or training crawlers, and can add rules to robots.txt                                           | Allow all three, and leave Bot Preference Sync off              |
| Bot Fight Mode                       | [Cannot be bypassed by WAF rules](https://developers.cloudflare.com/bots/get-started/bot-fight-mode/) and adds a script | Off for this static site                                        |
| WAF custom rules and challenges      | A challenge page is unreadable to a crawler                                                                             | Exclude verified bots from any challenge rule                   |
| Browser Integrity Check              | Can refuse clients with unusual headers                                                                                 | Leave on. Look at Security Events if a known crawler is refused |
| Rate limiting                        | Can stop a crawl partway                                                                                                | Not needed now. If added, exclude verified bots                 |
| Cloudflare Access                    | Requires a login                                                                                                        | Use only on preview addresses                                   |

## llms.txt

`/llms.txt` and `/llms-full.txt` are generated from the same content as the pages. The format is a proposal that some tools read. It is not a known ranking factor, and no search engine promises to use it.

## Search engine setup after launch

1. **Google Search Console:** add `urospolovina.com` as a domain property. Google shows a TXT record. Add it in Cloudflare DNS and verify.
2. Submit `https://urospolovina.com/sitemap-index.xml` under Sitemaps.
3. Inspect `/`, `/sr/` and `/projects/pausal/` with URL Inspection, and request indexing.
4. **Bing Webmaster Tools:** import the site from Search Console, or verify it with a DNS record. Submit the same sitemap.
5. Look at the Pages and Performance reports after two weeks, then once a month.

## What helps from here

Links from LinkedIn and from the project websites, and original articles, will do more than further technical changes. None of this guarantees a ranking or a mention in AI answers.

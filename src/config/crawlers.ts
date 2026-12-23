/**
 * Crawler policy, published as /robots.txt.
 *
 * robots.txt is a request, not a lock: well-behaved crawlers follow it and others ignore it.
 * Purposes come from each vendor's own documentation (links in docs/SEO_GEO_STRATEGY.md).
 */

/** Set to false to ask AI companies not to use this site for model training. */
export const allowModelTraining = true;

/** Builds the indexes behind classic web search. */
const search = ['Googlebot', 'Bingbot', 'Applebot'];

/** Builds the indexes behind AI search answers. Not used for training, according to the vendors. */
const aiSearch = ['OAI-SearchBot', 'Claude-SearchBot', 'PerplexityBot'];

/** Fetches a page because a person asked an assistant about it. Some of these ignore robots.txt. */
const userTriggered = ['ChatGPT-User', 'Claude-User', 'Perplexity-User'];

/** Collects content for training. The two *-Extended names are opt-out tokens, not bots. */
const training = ['GPTBot', 'ClaudeBot', 'Google-Extended', 'Applebot-Extended', 'CCBot'];

const group = (comment: string, agents: string[], allow: boolean) =>
  [
    `# ${comment}`,
    ...agents.map((agent) => `User-agent: ${agent}`),
    allow ? 'Allow: /' : 'Disallow: /',
  ].join('\n');

export const robotsTxt = (sitemapUrl: string) =>
  [
    group('Everyone else', ['*'], true),
    group('Search engines', search, true),
    group('AI search', aiSearch, true),
    group('Assistants acting for a person', userTriggered, true),
    group('Model training', training, allowModelTraining),
    `Sitemap: ${sitemapUrl}`,
  ].join('\n\n') + '\n';

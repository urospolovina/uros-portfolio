/** Checks the built files in dist/, the way a crawler without JavaScript sees them. */
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { test } from 'node:test';

const origin = 'https://urospolovina.com';
const dist = new URL('../dist/', import.meta.url);
const read = (path) => readFileSync(new URL(path, dist), 'utf8');
const all = (text, pattern) => [...text.matchAll(pattern)].map((match) => match[1]);
const first = (text, pattern) => text.match(pattern)?.[1];
const decode = (text) =>
  text.replaceAll('&#38;', '&').replaceAll('&amp;', '&').replaceAll('&#39;', "'");

const pages = readdirSync(dist, { recursive: true })
  .filter((file) => file.endsWith('.html'))
  .map((file) => ({ file, path: `/${file.replace(/index\.html$/, '')}`, html: read(file) }));
const indexable = pages.filter(({ file }) => !file.endsWith('404.html'));
const byPath = new Map(indexable.map((page) => [page.path, page]));

const alternates = (html) =>
  Object.fromEntries(
    [...html.matchAll(/rel="alternate" hreflang="([^"]+)" href="([^"]+)"/g)].map((m) => [
      m[1],
      m[2],
    ]),
  );

test('every expected page exists in both languages', () => {
  const expected = [
    '/',
    '/about/',
    '/experience/',
    '/projects/',
    '/projects/pausal/',
    '/projects/pausal-ai-integration/',
    '/projects/bedem/',
    '/projects/unbag/',
    '/projects/inboxstorage/',
    '/expertise/',
    '/leadership/',
    '/contact/',
    '/privacy/',
  ];
  for (const path of expected) {
    assert.ok(byPath.has(path), path);
    assert.ok(byPath.has(`/sr${path}`), `/sr${path}`);
  }
});

test('titles and descriptions are present, unique and a sensible length', () => {
  const seen = new Set();
  for (const { path, html } of indexable) {
    const title = decode(first(html, /<title>([^<]+)<\/title>/) ?? '');
    const description = decode(first(html, /<meta name="description" content="([^"]+)"/) ?? '');
    assert.ok(title.length >= 15 && title.length <= 65, `${path} title: ${title.length}`);
    assert.ok(
      description.length >= 70 && description.length <= 170,
      `${path} description: ${description.length}`,
    );
    for (const text of [title, description]) {
      assert.ok(!seen.has(text), `${path} repeats: ${text}`);
      seen.add(text);
    }
  }
});

test('pages have one h1, no skipped heading levels and a language', () => {
  for (const { file, html } of pages) {
    const levels = all(html, /<h([1-6])[\s>]/g).map(Number);
    assert.equal(levels.filter((level) => level === 1).length, 1, `${file} h1 count`);
    levels.forEach((level, i) => {
      assert.ok(level <= (levels[i - 1] ?? 0) + 1, `${file} skips to h${level}`);
    });
    assert.match(html, file.startsWith('sr/') ? /<html lang="sr-Latn"/ : /<html lang="en"/);
  }
});

test('canonical and hreflang links are self-referencing and reciprocal', () => {
  for (const { path, html } of indexable) {
    assert.equal(first(html, /rel="canonical" href="([^"]+)"/), origin + path);
    const links = alternates(html);
    if (!links.en) continue; // An article without a translation.
    assert.equal(links['x-default'], links.en);
    assert.ok(Object.values(links).includes(origin + path), `${path} is not in its own set`);
    for (const url of Object.values(links)) {
      const target = byPath.get(url.slice(origin.length));
      assert.ok(target, `${path} points to missing ${url}`);
      assert.deepEqual(alternates(target.html), links, `${path} and ${url} disagree`);
    }
  }
});

test('internal links and assets resolve', () => {
  const targets = (html) => all(html, /(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g);
  for (const { file, html } of pages) {
    for (const target of new Set(targets(html))) {
      const path = target.endsWith('/') ? `${target}index.html` : target;
      assert.ok(existsSync(new URL(`.${path}`, dist)), `${file} links to missing ${target}`);
    }
  }
});

test('social images exist', () => {
  for (const { file, html } of pages) {
    const image = first(html, /property="og:image" content="([^"]+)"/);
    assert.ok(image?.startsWith(origin), file);
    assert.ok(existsSync(new URL(`.${image.slice(origin.length)}`, dist)), `${file}: ${image}`);
  }
});

test('structured data parses, and every reference points to a node on the page', () => {
  for (const { path, html } of indexable) {
    const graph = JSON.parse(first(html, /<script type="application\/ld\+json">(.*?)<\/script>/s))[
      '@graph'
    ];
    const ids = new Set(graph.map((node) => node['@id']));
    assert.equal(ids.size, graph.length, `${path} repeats an @id`);
    const visit = (value, isNode) => {
      if (value === null || typeof value !== 'object') return;
      const keys = Object.keys(value);
      if (!isNode && keys.length === 1 && keys[0] === '@id') {
        assert.ok(ids.has(value['@id']), `${path} refers to missing ${value['@id']}`);
      }
      Object.values(value).forEach((child) => visit(child, false));
    };
    graph.forEach((node) => visit(node, true));

    const person = graph.find((node) => node['@type'] === 'Person');
    assert.equal(person['@id'], `${origin}/#person`);
    assert.equal(graph.find((node) => node['@type'] === 'WebSite')['@id'], `${origin}/#website`);
    const crumbs = graph.find((node) => node['@type'] === 'BreadcrumbList');
    assert.equal(Boolean(crumbs), !['/', '/sr/'].includes(path), `${path} breadcrumbs`);
    crumbs?.itemListElement.forEach(({ item }) => {
      assert.ok(byPath.has(item.slice(origin.length)), `${path} breadcrumb ${item}`);
    });
  }
});

test('pages contain no JavaScript and no inline styles', () => {
  for (const { file, html } of pages) {
    assert.deepEqual(
      all(html, /<script([^>]*)>/g).filter((tag) => !tag.includes('application/ld+json')),
      [],
      file,
    );
    assert.doesNotMatch(html, /<style|\sstyle="|\son[a-z]+="/, file);
  }
});

test('the sitemap lists exactly the indexable pages', () => {
  const sitemaps = all(read('sitemap-index.xml'), /<loc>([^<]+)<\/loc>/g);
  const urls = sitemaps.flatMap((url) =>
    all(read(url.slice(origin.length + 1)), /<loc>([^<]+)<\/loc>/g),
  );
  assert.deepEqual(urls.sort(), indexable.map(({ path }) => origin + path).sort());
});

test('404 pages are noindex and have no canonical', () => {
  for (const file of ['404.html', 'sr/404.html']) {
    assert.match(read(file), /<meta name="robots" content="noindex"/);
    assert.doesNotMatch(read(file), /rel="canonical"/);
  }
});

test('robots.txt allows search and AI retrieval and names the sitemap', () => {
  const groups = read('robots.txt').split('\n\n');
  for (const agent of ['*', 'Googlebot', 'Bingbot', 'OAI-SearchBot', 'Claude-User']) {
    const group = groups.find((text) => text.includes(`User-agent: ${agent}\n`));
    assert.match(group ?? '', /\nAllow: \/$/, agent);
  }
  assert.ok(read('robots.txt').includes(`Sitemap: ${origin}/sitemap-index.xml`));
});

test('llms.txt links to pages that exist', () => {
  for (const url of all(read('llms.txt'), /\]\((https:[^)]+)\)/g)) {
    const path = url.slice(origin.length);
    assert.ok(byPath.has(path) || existsSync(new URL(`.${path}`, dist)), url);
  }
});

test('the essential facts are in the HTML itself', () => {
  const home = read('index.html');
  for (const fact of [
    'Technical Project Manager &amp; Engineering Lead',
    'Belgrade, Serbia',
    'Pausal.rs',
    'https://www.linkedin.com/in/uros-polovina/',
  ]) {
    assert.ok(home.replaceAll('&#38;', '&amp;').includes(fact), fact);
  }
});

#!/usr/bin/env node
// Automated QC for a comparison article (stage 8 of the affiliate-article method).
// Usage: npm run build && node scripts/qc.mjs <slug> [<slug> ...]
// Exits 1 if any check fails. Judgment checks (facts, copy, design) are not covered here.
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const read = (p) => fs.readFileSync(path.join(root, p), 'utf8');
const exists = (p) => fs.existsSync(path.join(root, p));
const site = JSON.parse(read('src/data/site.json'));
const tested = new Set(JSON.parse(read('src/data/tested.json')).items.map((i) => i.id));

const BANNED = [
  // self-undermining / research narration
  /to keep this honest/i, /based on (the )?listings/i, /not personally tested/i, /\bI only tested\b/i, /I haven'?t tried/i,
  // platform narration / fake scarcity
  /\b(GYG|GetYourGuide|Viator|Tripadvisor) (showed|shows|says|listed|lists)\b/i, /spots? left/i, /selling out fast/i, /likely to sell out/i,
  // AI tells and high-school openers
  /\bdelve\b/i, /whether you'?re/i, /in the heart of/i, /\bunforgettable\b/i, /\bnestled\b/i, /feeling overwhelmed/i,
  /they'?re all (the same|similar)/i,
];
const TESTED_CLAIM = /\b(I|we) (tried|tested|rode|took|booked|did)\b|\bpersonally tested\b|\bour team\b/i;

const strip = (html) => html.replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '');
const text = (html) => strip(html).replace(/<[^>]+>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');

function check(slug) {
  const fails = [];
  const warn = [];
  const fail = (m) => fails.push(m);
  const htmlPath = `dist/${slug}.html`;
  if (!exists(htmlPath)) return { fails: [`${htmlPath} missing (run npm run build first)`], warn };
  const html = read(htmlPath);
  const body = html.slice(html.indexOf('<article'), html.lastIndexOf('</article>'));
  const bodyText = text(body);

  // Em dashes (body copy, title, meta).
  const em = (strip(html).match(/[^\n]{0,40}—[^\n]{0,40}/g) || []).filter((s) => !/<script/.test(s));
  if (em.length) fail(`em dash x${em.length}: "${em[0].replace(/<[^>]+>/g, '').trim()}"`);

  // Banned phrases.
  for (const re of BANNED) { const m = bodyText.match(re); if (m) fail(`banned phrase: "${m[0]}"`); }

  // Affiliate links: rel + params; no non-partner booking links.
  const links = [...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>/g)].map((m) => ({ tag: m[0], href: m[1].replace(/&amp;/g, '&') }));
  for (const l of links) {
    let u; try { u = new URL(l.href, site.url); } catch { continue; }
    const host = u.hostname;
    const partner = /getyourguide\./.test(host) ? 'gyg' : /viator\.com$/.test(host) ? 'viator' : null;
    if (partner) {
      const cfg = site.affiliates[partner];
      if (!/rel="[^"]*nofollow[^"]*sponsored[^"]*noopener|rel="nofollow sponsored noopener"/.test(l.tag)) fail(`affiliate link without rel="${site.affiliates.rel}": ${l.href.slice(0, 90)}`);
      for (const [k, v] of Object.entries(cfg.params)) if (u.searchParams.get(k) !== v) fail(`${partner} link missing ${k}=${v}: ${l.href.slice(0, 90)}`);
      if (!u.searchParams.get(cfg.campaignParam)) fail(`${partner} link missing ${cfg.campaignParam}: ${l.href.slice(0, 90)}`);
    } else if (/(booking\.com|klook\.|tiqets\.|headout\.|musement\.|bigbustours\.com|viennasightseeing\.at)/.test(host)) {
      fail(`non-partner booking link: ${l.href.slice(0, 90)}`);
    }
  }

  // Cards: photos, pills, questions, tested claims.
  const setFile = `src/content/cards/${slug}.json`;
  if (exists(setFile)) {
    const set = JSON.parse(read(setFile));
    set.cards.forEach((c, i) => {
      const n = `card ${i + 1} (${c.id})`;
      if (c.photos.length > 10) fail(`${n}: ${c.photos.length} photos (max 10)`);
      else if (c.photos.length < 9) (set.photoWaiver ? warn.push : fail).call(set.photoWaiver ? warn : fails, `${n}: ${c.photos.length} photos (need 9-10)${set.photoWaiver ? ` [waived: ${set.photoWaiver}]` : ''}`);
      if (new Set(c.photos.map((p) => p.src)).size !== c.photos.length) fail(`${n}: duplicate photo`);
      for (const p of c.photos) {
        if (/^https?:/.test(p.src)) fail(`${n}: hotlinked photo ${p.src}`);
        else if (!exists(`public${p.src}`)) fail(`${n}: photo missing on disk ${p.src}`);
        if (!p.alt || p.alt.length < 8) fail(`${n}: photo without useful alt ${p.src}`);
      }
      if (c.pills.length < 6 || c.pills.length > 8) fail(`${n}: ${c.pills.length} pills (need 6-8)`);
      if (c.pills.some((p) => !p.detail?.trim())) fail(`${n}: pill without dropdown detail`);
      if (c.questions.length !== 5) fail(`${n}: ${c.questions.length} traveller questions (need exactly 5)`);
      if (!c.pick?.trim() || !c.skip?.trim()) fail(`${n}: missing Pick/Skip`);
      if (/everyone|anyone/i.test(c.pick)) fail(`${n}: Pick line too generic`);
      if (c.tested && !tested.has(c.id)) fail(`${n}: marked tested but not in src/data/tested.json`);
      const cardText = [c.why, c.pick, c.skip, ...c.questions.map((q) => q.a), ...c.pills.map((p) => p.detail)].join(' ');
      if (!tested.has(c.id) && TESTED_CLAIM.test(cardText)) fail(`${n}: first-hand claim on an untested product: "${cardText.match(TESTED_CLAIM)[0]}"`);
      if (!c.ratings.length) warn.push(`${n}: no ratings`);
      if (!/getyourguide|viator/.test(c.book.url)) fail(`${n}: main button is not a partner link`);
    });
    // Ranking: cards must be ordered by their weighted score, highest first.
    if (set.criteria?.length) {
      const tw = set.criteria.reduce((t, k) => t + k.weight, 0);
      const sc = set.cards.map((c) => set.criteria.reduce((t, k) => t + (c.scores?.[k.key] ?? 0) * k.weight, 0) / tw);
      set.cards.forEach((c, i) => { if (set.criteria.some((k) => c.scores?.[k.key] == null)) fail(`card ${i + 1} (${c.id}): missing a criterion score`); });
      if (sc.some((v, i) => i && v > sc[i - 1])) fail(`cards not in score order: ${sc.map((v) => v.toFixed(2)).join(', ')}`);
      if (tw !== 100) fail(`criteria weights sum to ${tw}, not 100`);
    }
  } else warn.push(`no card set at ${setFile}`);

  // JSON-LD parses and has Article + ItemList + FAQPage.
  const types = [];
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    try { types.push(JSON.parse(m[1])['@type']); } catch (e) { fail(`JSON-LD does not parse: ${e.message}`); }
  }
  for (const t of ['Article', 'ItemList', 'FAQPage']) if (!types.includes(t)) fail(`JSON-LD missing ${t}`);

  // Title, meta, canonical.
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? '';
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? '';
  if (title.length < 45 || title.length > 62) fail(`title ${title.length} chars (aim 50-60): ${title}`);
  if (desc.length < 135 || desc.length > 160) fail(`meta description ${desc.length} chars (aim 140-155)`);
  if (!html.includes(`<link rel="canonical" href="${site.url}/${slug}"`)) fail('canonical missing or wrong');
  if ([...body.matchAll(/<img\b[^>]*src="(https?:[^"]+)"/g)].length) fail('hotlinked image in article');

  // Wiring: sitemap, homepage, menu, internal links in/out.
  const href = `/${slug}`;
  if (!read('dist/sitemap.xml').includes(`${site.url}${href}<`)) fail('not in sitemap');
  if (!read('dist/index.html').includes(`href="${href}"`)) fail('not linked from homepage');
  if (!read('src/components/Header.astro').includes(`'${href}'`)) fail('not in menu');
  const others = fs.readdirSync(path.join(root, 'dist')).filter((f) => f.endsWith('.html') && f !== `${slug}.html` && !['index.html', '404.html', 'search.html', 'contact.html', 'about.html'].includes(f));
  // Count links in the article body only (header/footer links don't count).
  const bodyOf = (h) => h.slice(h.indexOf('<article'), h.lastIndexOf('</article>'));
  const inbound = others.filter((f) => bodyOf(read(`dist/${f}`)).includes(`href="${href}`)).length;
  if (inbound < 2) fail(`${inbound} in-body links from other articles (need 2+)`);
  const outbound = new Set([...body.matchAll(/href="(\/[a-z0-9-]+)(#[^"]*)?"/g)].map((m) => m[1]).filter((h) => h !== href)).size;
  if (outbound < 2) fail(`${outbound} internal links out to other pages (need 2+)`);

  return { fails, warn };
}

const slugs = process.argv.slice(2);
if (!slugs.length) { console.error('usage: node scripts/qc.mjs <slug> [...]'); process.exit(2); }
let bad = 0;
for (const slug of slugs) {
  const { fails, warn } = check(slug);
  console.log(`${fails.length ? 'FAIL' : 'PASS'}  ${slug}${fails.length ? `  (${fails.length})` : ''}`);
  for (const f of fails) console.log(`  - ${f}`);
  for (const w of warn) console.log(`  ~ ${w}`);
  if (fails.length) bad++;
}
process.exit(bad ? 1 : 0);

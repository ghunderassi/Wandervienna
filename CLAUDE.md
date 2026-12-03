# WanderVienna: notes for Claude

Read this first. Articles follow `.claude/skills/affiliate-article/SKILL.md` (the team's affiliate-article method).

## Site
- **Site:** www.wandervienna.com. Niche: day trips and things to book in and around Vienna. Astro static site on Cloudflare Pages; `main` deploys to production.
- **Language:** English. **Voice:** first person singular, author **Balázs Sipos** (`author` field). Owner replies to Claude in Hungarian.
- **URLs:** no trailing slash, `/slug` (build format `file`).

## Affiliate partners
- Config lives in `src/data/site.json` → `affiliates`. Never hand-type partner params: `src/lib/affiliate.ts` adds them.
- **GetYourGuide** `partner_id=AJ9XADG` (+ `utm_medium=online_publisher&mkt_cmp=true&cmp=<campaign>`). Default winner when both partners sell the same product.
- **Viator** `pid=P00240484&mcid=42383&medium=link&campaign=<campaign>`.
- No Tripadvisor affiliate (Travelpayouts not available). Tripadvisor ratings may be shown, never as a booking link.
- Every affiliate link: `rel="nofollow sponsored noopener"`. Campaign format: `<slug>-card<N>` (main button), `<slug>-card<N>-rating`.

## Tested list
- `src/data/tested.json` is the ONLY source for "I tried it" claims. Add a product only when Balázs confirms it. Photos marked `own: true` must be his.

## Comparison articles
- Article copy: `src/content/guides/<slug>.md` with `cards: <slug>` and `faq:` in front matter.
- Cards: `src/content/cards/<slug>.json` (schema in `src/content.config.ts`), rendered by `src/components/CardList.astro` at the `{{hero-list}}` and `{{cards}}` placeholders. `{{faq}}` renders the article FAQ. JSON-LD (Article + ItemList + FAQPage) is generated.
- Card photos go in `public/images/<slug>/` as `.webp`, max ~1600px wide.
- Wiring for every new article: homepage card (`src/data/home.json`), menu (`src/components/Header.astro` → `explore`), footer (`site.json` → `footerDaytrips`), sidebar `related` on siblings, 2+ in-body links from existing articles. Sitemap and search index are automatic.

## QC
- `npm run build && npm run qc -- <slug>` must print PASS before a PR. Judgment checks (facts re-opened live, copy, 375px layout) are done by hand / a fresh subagent.

## Backlog
- `articles/BACKLOG.md`.

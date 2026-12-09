---
name: affiliate-article
description: Research, write, QC and ship a high-converting "best X in Y" comparison article (listicle) for an affiliate site - keyword clustering, topic gate, live-listing research, original logistics comparison, answer-first intro, data-driven cards, strict QC, wiring and measurement. Use whenever the user asks for a new article, a refresh of an existing one, a keyword backlog, "write the next article", "best tours / cruises / hotels in <city>", or a QC / fact-check of a comparison page.
---

# Affiliate comparison articles that actually sell

**Core belief: traffic does not pay the bills, buyers do.** Every article exists to help a reader who is close to booking pick the right option and click through. Copy is judged by whether it moves that reader to book, not by word count or "SEO coverage". (Approach adapted from Grow and Convert's "Pain Point SEO".)

The pipeline has 9 stages. Don't skip any; each one exists because skipping it once cost rankings or money.

```
1 Keywords -> 2 Gate -> 3 Brief -> 4 Live research -> 5 Angle
-> 6 Write (intro + cards + body) -> 7 Wire -> 8 QC + fact check -> 9 Ship + measure
```

---

## Setup (do this once per site)

Put these in the project's `CLAUDE.md` or a `site.json` the model reads first:
- Site name, niche, languages, brand voice (first person, the author's real name).
- **Affiliate partners and link format**: partner ids, required URL params, `rel="nofollow sponsored noopener"`. Which partner wins when two sell the same product (e.g. pick the one with the higher commission).
- **Tested list**: the exact products the author really used themselves (product id or operator name). This is the ONLY source for "I tried it" claims.
- Card template / builder: cards should be data (one JSON per article) rendered by a script, never hand-written HTML per card. That keeps facts, translations and layout in sync.
- Where the backlog lives (`backlog/*.csv` or `articles/BACKLOG.md`).

---

## 1. Keywords: pick by buying intent, not volume

Priority order:
1. **Category** ("dinner cruise paris", "best night cruise budapest") - the reader is shopping. Money pages.
2. **Comparison / alternatives** ("X vs Y", "alternatives to X").
3. **Jobs-to-be-done** ("what to do at night with kids", "where to propose on a cruise") - real advice first, then the product as the strongest solution.

Skip informational top-of-funnel ("history of the river") unless it feeds a money page.

Process:
- **Seed wide**: every bookable vertical in the city (cruises, spas, day trips, food tours, tickets/passes, experiences, stays). Extend from the OTA's category pages.
- **Demand** from Google Keyword Planner (location: all locations, tourists search from abroad). Search Console is not a demand tool. CPC is NOT a value signal.
- **BOFU filter**: keep queries with tickets, book, price, best, top, vs, private, dinner, sunset, for couples/families, tour, pass, deal, tonight, NYE... Keep every BOFU keyword with 10+ searches - small variants add up.
- **Dedupe Keyword Planner close variants** before summing (identical metrics = one keyword), or totals inflate 2-5x.
- **Cluster = one page per buying intent.** Test: Google the two biggest keywords; if 4+ of the top 10 URLs match, they are one page. Smaller same-intent keywords become a section/FAQ, not a URL. **The volume threshold applies to the cluster total, not single keywords.** Merge when in doubt; near-duplicate pages (sunset vs evening vs night) are the main ranking risk.
- **Frame clusters as "best X" pages.** Single-product intents go last or merge into a best-X page.
- **Dedupe against the site**: covered (skip) / weak (refresh the existing page) / gap (new article).
- **Value**: commission per booking = partner rate x typical basket (price x party size). Priority = cluster volume x commission per booking x (gap 1.0, weak 0.6). Not bookable through a partner = drop.

Backlog row: `cluster, main_keyword, keywords, total_volume, partner, rate, basket, commission_per_booking, status, reason, target_url, priority, batch`.

Pace: first batch ~10 articles, wait 1-2 weeks, check indexing and impressions. Healthy -> 15-20 per batch. Indexing stalls -> pause, refresh old pages instead.

---

## 2. Gate (before any drafting)

- **Cannibalization**: grep the site and sitemap for the main keyword. If a page already serves the intent, upgrade it instead.
- **Enough real options**: aim for 10 +/- 3 bookable options that really differ (price, duration, inclusions, meeting point, group size, timing). Five near-identical listings fail. Under 7 is the owner's call.
- **Room on page 1**: look at the top Google results. If one already has a good side-by-side comparison with current prices, ours must beat it on facts or logistics, or it doesn't get written.
- **Indexing brake**: if the last 2 published articles are 14+ days old and still "Discovered/Crawled - not indexed", don't add a page; refresh an existing one.

---

## 3. Brief (owner approves before writing)

Google the main keyword, take the page-one organic URLs (skip ads, maps, OTA search pages), and extract: subtopics most results cover, the questions they answer, median length. Add the one-line **angle: what page one misses that we add.** The owner OKs the brief, then writing starts. After the draft, score coverage against the brief: every missing subtopic is either added (if a buyer wants it) or deliberately left out with a reason. Never pad for length or copy a competitor's layout.

---

## 4. Live research (exact products only)

For each option open its **exact product page** on each OTA (GetYourGuide, Viator, Tiqets, Booking, the operator). Use a real browser; some OTAs block scripts. Record and date:
- Adult price at the lowest **normal** date (not promo-only), kids price, free-under age. The card's big price = the price of what the main button books.
- Rating + review count **per site, separately**, only from that exact product's listing (same operator, different product does not count).
- Duration, meeting point / pier, fixed slot vs flexible, languages, inclusions. Watch out: OTA pages run "Includes" and "Not included" together; every "included" claim must sit clearly on the included side (most common error).
- Still sold? Discontinued -> remove or ask; never swap in a replacement just for its commission.
- Which listings are the same boat/operator sold twice.
- 9-10 photos available from the exact product's own gallery.

Then collect the **logistics that make the comparison** - this is what makes the page worth more than an OTA search:
- time actually doing the thing vs on the road; price per hour; price per person at the minimum group; real total once extras are added; start point and last return; group size; kids policy.

Use them as filter pills, Pick/Skip lines, and a short methodology section (what was compared, from which listings, on which date). **Never invent first-hand experience.** Own photos/experience come only from the owner.

---

## 5. Find the angle (answer before writing)

- **Who is the reader?** ("a couple in town for 3 nights who wants a fun evening with drinks, not a wine tasting")
- **How do they arrive?** Almost always Google, on a phone, ready to book tonight or this week. Low patience.
- **What's original here?** The side-by-side on the details that decide the booking + what the author really did.
- **What would make them pick wrong?** That pitfall is usually the best hook.

If you can't answer these, the piece will be generic. Stop and dig more.

---

## 6. Write

### 6a. Intro: answer first (2 short paragraphs, nothing else)

1. **Paragraph 1 = the answer.** "If it's your first [X], book the **[price + #1 pick + where it leaves from]**" (linked to the #1 card), then 2-3 concrete reasons in one sentence: frequency, ticket flexibility, one insider timing tip - valid in the current season.
2. **Paragraph 2 = proof + range + next steps.** "**I tried N of these M myself** over X days in [City]. Below are all M and who each suits, from [cheapest + price] to [priciest + price]." Then 2-3 internal links phrased as the reader's next question ("Rather eat on board? See my dinner cruises."). Only to published pages, plain links, no affiliate links here.
3. **No closing fluff.** No "scroll down / use the filters" sentence. The comparison is directly below.

Example shape:
> If it's your first river cruise here, book the **€18 one-hour loop from the main pier**. Boats leave every 30 to 60 minutes, the ticket works any time that day, and if you board just before the hour after dark, you're on the water when the lights come on.
>
> **I rode 5 of these 11 cruises myself** over 12 days in the city. Below are all 11 and who each suits, from a €17 classic to a €399 private boat. Rather eat on board? See my dinner cruises.

### 6b. Page structure

- Hero comparison list (all options, one line each) -> **card #1 immediately** (nothing in between) -> ... -> last card -> then guides, price tables, "which should you book", methodology, FAQ.

### 6c. Card anatomy (every card)

- Title, kicker ("Best for couples"), 9-10 photos in **selling order** (money shot first; no maps, menus, text boards; no borrowed or duplicate photos).
- Big price = what the main button books.
- **Main button = affiliate booking link to the exact product** ("Check Availability"), sticky on mobile. Your own guide/review goes only in a small sublink.
- Rating summary with each site (GYG / Viator / Tripadvisor) as a separate entry, each linking to the exact product.
- 6-8 spec pills (time, languages, access & kids, what you get, vibe, meeting point...), each a dropdown with the extra facts.
- **Pick / Skip line**: who should book it, who should not - specific, never "great for everyone".
- How it beats the alternatives and what the price buys.
- Exactly 5 "questions travellers ask" per card.
- **Every ranked card needs a GYG link** (owner rule, 2026-12-09): a ranking without a bookable ticket is worthless. Before using a Viator-only link, search GYG for the same operator's product (supplier page `getyourguide.com/<operator>-s<id>/`); GYG wins when both sell it. Places no partner sells go in an editorial section, not in the ranking.
- **Ranked, not just listed** (owner rule, 2026-12-03): every comparison is an explicit ranking. Define weighted criteria in the card set (`criteria`, weights sum to 100), score every card 1-10 per criterion, order cards by the weighted score, and show the ranked hero list with scores, a score matrix (`{{scores}}`) and a head-to-head table with a winner per row and a verdict. Weights are set before scoring and never tuned to push a favourite (e.g. the tested product) to #1. QC checks the order.

### 6d. The body sells

- Selling is not dirty: a buying-intent reader expects a recommendation.
- Proof over adjectives: concrete specs, own photos for tested items, short real guest quotes (no site name).
- Honest cons are about the **product** ("English commentary only"), never about your research method.
- Remove outdated facts immediately - stale details kill trust faster than missing ones.
- Short paragraphs, bold the decision facts, scannable.

### 6e. Style rules (hard)

**Do:** be specific (prices, minutes, piers, counts); show expertise, don't claim it; one contrarian/insider point where honest.

**Never:**
- High-school openers ("X is a beautiful city on the river...", "Feeling overwhelmed by options?").
- "They're all the same" (tells the reader to buy the cheapest anywhere).
- Self-undermining lines: "to keep this honest", "I only tested 1 of 7", "based on listings", "not personally tested".
- Naming platforms or review totals in intro/meta ("65,933 verified reviews on GetYourGuide").
- Platform narration anywhere ("GYG showed 2 spots left"), fake scarcity, dated availability.
- Claims resting on a single guest review stated as fact.
- "Tested / personally / we tried" for anything not on the tested list. No invented "our team", quotes or photos.
- Em dashes. AI tells: "delve", "whether you're", "in the heart of", "unforgettable", "nestled".
- Translating brand, boat or venue names.

### 6f. CTAs match intent

Category/comparison pages: "Check Availability" on every card. Jobs-to-be-done pages: recommend the 1-2 products that solve the job, direct link. All affiliate links `rel="nofollow sponsored noopener"` + the partner's required params.

---

## 7. Wire it into the site (every new article, unasked)

- 8 hand-picked related articles (best first); add the new page to its siblings' related lists too.
- Homepage tile, menu, hub/footer list where similar articles live.
- Contextual in-body links **from 2-3 existing pages** where a reader would want it; links out to related money pages. Only link to live pages.
- Sitemap, search index, JSON-LD (Article + ItemList + FAQPage).
- If a title ever changes, change it everywhere it is listed (homepage, menus, JSON-LD, search index, translations).

---

## 8. QC (strict, ideally by a fresh subagent that did not write the page)

Result per article: **PASS**, **FIXED** (fixed every fail and re-ran), or **HOLD** (needs an owner decision; does not ship).

**Automated (script it once, run every time, fix until clean):** em dashes; affiliate `rel` and params on every link; no non-partner booking links; platform-narration and self-undermining phrases; "tested" claims vs the tested list; 9-10 photos per card; 6-8 pills per card, all dropdowns; JSON-LD parses; title ~50-60 chars, meta ~140-155; canonical; no hotlinked images; page in sitemap, homepage, menu; 2+ internal links in and out.

**Judgment:**
- Facts: re-open 3+ cards' live listings; any mismatch in price, ratings, duration, meeting point, inclusions = fix. Every card bookable for a normal date. No product listed twice unless stated.
- Honesty: included vs not included; tested claims; no fake scarcity.
- Copy: first sentence speaks to a specific reader situation? **Could a competitor's page have the exact same intro? If yes, rewrite.** Original side-by-side analysis exists (a list of listings = FAIL). Pick/Skip specific on every card.
- Design: phone width 375px, no horizontal overflow, buttons not clipped, popovers on screen, links have proper hover colors.
- Wiring: one intent per page; product overlap with any existing page <= 50%.

Report: one line per article: `PASS|FIXED|HOLD  <slug>  <what / why>`.

**Fact refresh (before publishing and periodically):** for every card, re-check price, kids price, ratings per site, duration, meeting point, inclusions, still-sold, on the exact product. Fix the card data once; translations pull prices/links/photos from it. Also grep hand-written prices in intro, FAQ, price tables, JSON-LD. Report as a table: card | old -> new price | old -> new ratings | open questions.

---

## 9. Ship and measure

- Preview link -> owner approval -> one PR per approved batch -> merge -> check the live page at phone width -> request indexing in Search Console.
- Monthly: pages ranking 4.5-20 for their target searches get refreshed **before** new gaps are written. Track revenue and clicks per page; see which clusters earn; re-pull volumes and re-sort the backlog.

---

## The secret sauce: the correction loop

This skill is only as good as its rule list. **Every time the owner corrects something on a page, add the rule here (or to the QC script if it can be automated) in the same session**, so the next article never repeats it. Nearly every "Never" above started as one correction. Start with this file, then let it grow with your own site's corrections.

Working style that keeps quality high:
- Ask the owner at most once up front; then decide, log decisions, and batch open questions (partner codes, replacements, "did you test this?") into one final report.
- Owner-only facts (what they tested, their photos, partner codes) are never guessed.
- Run checks instead of asking about anything a check can settle.

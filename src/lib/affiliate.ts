import site from '../data/site.json';

export type Partner = keyof typeof site.affiliates & ('gyg' | 'viator');

const hostOf: Record<Partner, RegExp> = {
  gyg: /(^|\.)getyourguide\.[a-z.]+$/,
  viator: /(^|\.)viator\.com$/,
};

/** Which partner a product URL belongs to, or null for a non-partner link. */
export function partnerOf(url: string): Partner | null {
  try {
    const host = new URL(url).hostname;
    return (Object.keys(hostOf) as Partner[]).find((p) => hostOf[p].test(host)) ?? null;
  } catch {
    return null;
  }
}

/**
 * Turns a clean product URL into a tracked affiliate link: adds the partner's
 * required params (from site.json) and a campaign label so clicks can be
 * attributed per article and per card, e.g. "best-hop-on-hop-off-bus-vienna-card1".
 */
export function affiliateUrl(url: string, campaign: string): string {
  const p = partnerOf(url);
  if (!p) throw new Error(`Not a partner URL: ${url}`);
  const cfg = site.affiliates[p];
  const u = new URL(url);
  for (const [k, v] of Object.entries(cfg.params)) u.searchParams.set(k, v);
  u.searchParams.set(cfg.campaignParam, campaign);
  return u.toString();
}

export const affiliateRel = site.affiliates.rel;
export const partnerLabel = (p: Partner) => site.affiliates[p].label;

/**
 * Forward only non-sensitive marketing attribution values to the official Kiwify checkout.
 * This does not fire payment/analytics events or alter the configured checkout path.
 */
const CAMPAIGN_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;

export function withCampaignParams(checkoutUrl: string, landingSearch: string): string {
  const destination = new URL(checkoutUrl);
  const incoming = new URLSearchParams(landingSearch);
  for (const key of CAMPAIGN_KEYS) {
    if (destination.searchParams.has(key)) continue;
    const value = incoming.get(key);
    if (value && value.length <= 200) destination.searchParams.set(key, value);
  }
  return destination.toString();
}

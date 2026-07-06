// Central map of affiliateKey -> outbound merchant URL.
// Notino's affiliate program runs through CJ, Brandreward, or Yieldkit depending
// on region - once approved, replace these placeholder product URLs with the
// tracking links issued by that network (do not hardcode a network's base URL
// here until you have the real tracking ID).
export const affiliateLinks: Record<string, string> = {
  "notino-fakhar-black":
    "https://www.notino.co.uk/search/?q=lattafa+fakhar+black",
};

export function resolveAffiliateUrl(key: string): string | undefined {
  return affiliateLinks[key];
}

/// <reference types="vite/client" />
const env = import.meta.env;

function checkout(value: string | undefined) {
  try {
    const url = new URL(value || '');
    const allowedHost = url.hostname === 'kiwify.com.br' || url.hostname.endsWith('.kiwify.com.br') || url.hostname === 'kiwify.com' || url.hostname.endsWith('.kiwify.com');
    return url.protocol === 'https:' && allowedHost && !url.username && !url.password && (!url.port || url.port === '443') ? url.href : null;
  } catch { return null; }
}

function mediaSource(value: string | undefined) {
  const source = value?.trim();
  if (!source) return null;
  if (source.startsWith('/') && !source.startsWith('//') && !source.includes('\\')) return source;
  try {
    const url = new URL(source);
    return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
  } catch { return null; }
}

// Existing price is preserved. The 20-card collection is now included free.
export const product = {
  price: 18,
  currency: 'USD',
  formattedPrice: 'US$18',
  mainCount: 100,
  bonusCount: 20,
  totalCount: 120,
} as const;

export const config = {
  // Kiwify checkout is public (not a secret). Env var still wins if set.
  checkout: checkout(env.VITE_KIWIFY_CHECKOUT_URL) ?? checkout('https://pay.kiwify.com/LVspzG6'),
  video: mediaSource(env.VITE_VSL_VIDEO_URL) ?? '/videos/family-christmas-coloring.mp4',
  // Known width/height of the bundled default video (720x1280) so the frame never jumps.
  videoRatio: mediaSource(env.VITE_VSL_VIDEO_URL) ? null : 720 / 1280,
  captions: mediaSource(env.VITE_VSL_CAPTIONS_URL),
  // Meta Pixel ID is public by design; env var still wins if set.
  pixel: (/^\d{5,20}$/.test(env.VITE_META_PIXEL_ID || '') ? env.VITE_META_PIXEL_ID : null)
    ?? (/^\d{5,20}$/.test('1829037778265676') ? '1829037778265676' : null),
  contact: env.VITE_CONTACT_EMAIL || '',
  privacy: env.VITE_PRIVACY_URL || '',
  terms: env.VITE_TERMS_URL || '',
  refund: env.VITE_REFUND_URL || '',
};

const trackingKeys = new Set(['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content', 'utm_id', 'fbclid', 'gclid', 'ttclid', 'sck', 'src']);

// Only attribution parameters travel to checkout; never copy an entire visitor URL.
// Checkout-configured values win over incoming attribution values.
export function getCheckoutUrl(search = typeof window === 'undefined' ? '' : window.location.search) {
  if (!config.checkout) return null;
  const destination = new URL(config.checkout);
  const incoming = new URLSearchParams(search);
  for (const [key, value] of incoming) {
    if (trackingKeys.has(key) && value && value.length <= 512 && !destination.searchParams.has(key)) {
      destination.searchParams.set(key, value);
    }
  }
  return destination.href;
}

export type Preview = { src: string; alt: string; category: string };
// Add only approved, low-resolution previews extracted from the actual PDFs.
export const previews: Preview[] = [];
export const comparison: { before: string; after: string } | null = null;

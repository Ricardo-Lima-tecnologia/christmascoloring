import { config, product } from './config';

type Pixel = ((...args: unknown[]) => void) & {
  queue: unknown[][];
  callMethod?: (...args: unknown[]) => void;
  push?: Pixel;
  loaded?: boolean;
  version?: string;
};
declare global {
  interface Window {
    fbq?: Pixel;
    _fbq?: Pixel;
    __christmasPixelInitialized?: boolean;
  }
}

let optedOut: boolean | null = null;
let checkoutTracked = false;

function hasOptedOut() {
  if (optedOut !== null) return optedOut;
  try {
    optedOut = localStorage.getItem('christmas-marketing') === 'no';
  } catch {
    // Storage can be unavailable; an unreadable preference is not an opt-out.
    optedOut = false;
  }
  return optedOut;
}

function eventId(eventName: string) {
  const unique = globalThis.crypto?.randomUUID?.()
    ?? `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  return `${eventName.toLowerCase()}-${unique}`;
}

function eventParameters() {
  return {
    value: product.price,
    currency: product.currency,
    content_ids: ['christmas-kids-bundle'],
    content_type: 'product',
  };
}

export function enablePixel() {
  if (!config.pixel || hasOptedOut() || window.__christmasPixelInitialized) return;
  window.__christmasPixelInitialized = true;

  const pixel = function (...args: unknown[]) {
    if (pixel.callMethod) pixel.callMethod(...args);
    else pixel.queue.push(args);
  } as Pixel;
  pixel.queue = [];
  pixel.push = pixel;
  pixel.loaded = true;
  pixel.version = '2.0';
  window.fbq = pixel;
  window._fbq = pixel;

  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.append(script);

  pixel('consent', 'grant');
  pixel('init', config.pixel, {}, { agent: 'lovable' });
  pixel('track', 'PageView', {}, { eventID: eventId('PageView') });
  pixel('track', 'ViewContent', eventParameters(), { eventID: eventId('ViewContent') });
}

export function revokePixel() {
  optedOut = true;
  try {
    localStorage.setItem('christmas-marketing', 'no');
  } catch {
    // The in-memory opt-out still applies when storage is unavailable.
  }
  window.fbq?.('consent', 'revoke');
}

export function trackCheckout() {
  if (!config.checkout || checkoutTracked || hasOptedOut()) return;
  enablePixel();
  if (hasOptedOut() || !window.fbq) return;
  checkoutTracked = true;
  window.fbq('track', 'InitiateCheckout', eventParameters(), {
    eventID: eventId('InitiateCheckout'),
  });
  // Successful payment must be verified by Kiwify; landing clicks never fire Purchase.
}

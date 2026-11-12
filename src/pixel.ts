import { config, product } from './config';

type Pixel = ((...args: unknown[]) => void) & {
  queue: unknown[][];
  callMethod?: (...args: unknown[]) => void;
  push?: Pixel;
  loaded?: boolean;
  version?: string;
};
declare global { interface Window { fbq?: Pixel; _fbq?: Pixel } }

export function enablePixel() {
  if (!config.pixel) return;
  if (window.fbq) {
    window.fbq('consent', 'grant');
    return;
  }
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
  pixel('init', config.pixel);
  pixel('track', 'PageView');
  pixel('track', 'ViewContent', {
    content_name: '100 Christmas Coloring Pages + 20 Free Christmas Cards',
    content_ids: ['christmas-kids-bundle'],
    content_type: 'product',
    value: product.price,
    currency: product.currency,
  });
}

export function trackCheckout() {
  if (!config.checkout || !config.pixel) return;
  try {
    if (localStorage.getItem('christmas-marketing') !== 'yes') return;
  } catch { return; }
  enablePixel();
  window.fbq?.('track', 'InitiateCheckout', {
    content_ids: ['christmas-kids-bundle'],
    content_type: 'product',
    num_items: 1,
    value: product.price,
    currency: product.currency,
  });
  // Successful payment must be verified by Kiwify; landing clicks never fire Purchase.
}

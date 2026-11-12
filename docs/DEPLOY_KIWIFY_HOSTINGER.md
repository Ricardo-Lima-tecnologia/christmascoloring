# Kiwify storefront configuration & publishing

## Current app architecture
This repository is **TanStack Start (SSR)** with Lovable's Vite/TanStack configuration, **not** a plain static Vite SPA. Its `npm run build` output is **not automatically** a Hostinger shared-hosting `public_html/index.html` deployable directory. Do **not** upload the server bundle to public_html and assume it will work.

## How to configure
1. Create the main digital product in Kiwify and upload its real PDFs inside Kiwify. Keep paid PDFs **out of this public GitHub build**.
2. Create the two optional paid products and configure their order bumps through Kiwify.
3. Copy `.env.example` to a local `.env`, or configure the same public VITE_* variables in your hosting dashboard.
4. Set `VITE_KIWIFY_CHECKOUT_URL` to the real official HTTPS Kiwify link (`kiwify.com.br` or `kiwify.com` host).
5. Set the contact and legal policy links to the seller's **real** published URLs. Never invent legal policies.
6. Optionally set `VITE_META_PIXEL_ID`; the landing currently asks for marketing consent before loading the Pixel. Configure Purchase **inside Kiwify** and verify event de-duplication separately.
7. Test the official checkout in US and AU customer flows and confirm prices, accepted payment methods and currency as rendered by Kiwify. The landing's US$18 is an offer label, not a guarantee about checkout conversion.

## Running the site
```sh
npm install
npm run test
npm run lint
npm run dev
npm run build
```

## Publishing
- **Lovable:** edits to the connected `main` branch are synchronized to Lovable; publish in its dashboard once reviewed.
- **Hostinger with Node/SSR support or VPS:** use a deployment/runtime compatible with TanStack Start and the generated server build, with required environment variables. Confirm your hosting plan supports that runtime.
- **Hostinger shared hosting / public_html:** requires a **separate, tested conversion to a truly static frontend build** (or static prerender supported by the specific stack). Do not rename the current server build to `dist` and call it production-ready.

## Attribution and privacy
A direct click on a configured CTA forwards only `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, and `utm_term` if they are absent on the checkout URL. Other landing query values such as emails or tokens are not forwarded. Confirm Kiwify's active attribution behaviour when you run a real checkout test.

## Still to supply
- Real Kiwify checkout URL, seller email and verified legal policy URLs.
- Actual product page previews from the delivered PDFs; the gallery currently contains no original page thumbnails.
- Domain for canonical URL, sitemap and public indexing verification.

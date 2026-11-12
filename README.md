# Christmas Kids Coloring Bundle

Existing React 19 + TypeScript + Vite 6 sales page, redesigned in place for the updated offer. American English copy; static hosting; Kiwify remains the only checkout provider. No payment API or card form.

## Offer

- Main product: **100 Christmas Coloring Pages**.
- Included free bonus: **20 Printable Christmas Cards**. These are no longer a paid card add-on.
- Total: **120 festive printables**.
- Existing price preserved: **US$18**, one-time purchase.
- Existing A4/US Letter PDF and ages 4–8 information preserved.

Price and offer counts are centralized in `src/config.ts` (`product`). All purchase buttons use the same `VITE_KIWIFY_CHECKOUT_URL` through `getCheckoutUrl()`; no verified checkout has been supplied, so purchase buttons remain disabled and visibly disclose the pending checkout.

## Develop and verify

```sh
npm ci
cp .env.example .env
npm run dev
npm run build
node scripts/verify.mjs
```

The production output is `dist/`. Vite variables are public and baked into the build. Never put secrets in `VITE_*` fields. Rebuild after changing configuration. Existing `.openai/hosting.json` retains the Site identity and static directory.

## Configuration

| Variable | Purpose |
| --- | --- |
| `VITE_KIWIFY_CHECKOUT_URL` | The one official HTTPS Kiwify product checkout URL. Blank/invalid values disable all purchase CTAs. |
| `VITE_VSL_VIDEO_URL` | Direct playable MP4/WebM media URL or uploaded `/videos/file.mp4` asset; not a YouTube or Vimeo page URL. Blank renders a clearly designated static placeholder without fake controls. |
| `VITE_VSL_CAPTIONS_URL` | Optional English WebVTT asset. If used cross-origin, the media host must permit CORS for both video and caption assets. |
| `VITE_META_PIXEL_ID` | Optional Meta Pixel. Only loads after marketing consent. |
| `VITE_CONTACT_EMAIL` | Seller support address. |
| `VITE_PRIVACY_URL`, `VITE_TERMS_URL`, `VITE_REFUND_URL` | Actual seller policy pages. No policy or guarantee has been invented. |
| `VITE_SITE_URL` | Final HTTPS site URL for canonical, Open Graph image, robots.txt, and sitemap.xml. Without it, existing conservative crawling behavior remains `Disallow: /`. |

Checkout attribution passes only approved UTM and click-ID parameters. Existing checkout parameters win. No arbitrary visitor query strings or credentials are copied. This does not verify a real Kiwify transaction, currency support, delivery, or taxes.

## Visuals and product previews

`public/images/christmas-workshop*.webp` is generated decorative concept imagery, visibly labeled illustrative on the page. It is **not** proof of the actual included artwork. Responsive sizes: 420, 700, and 1400 pixels; all retain the same content.

Authentic preview assets have not been supplied. The showcase currently displays labeled theme illustrations. To activate the real gallery, add approved low-resolution previews extracted from the original product PDFs under `public/previews/` and populate `previews` in `src/config.ts` with `{src, alt, category}`. Existing categories are documented in `src/components/Media.tsx`. Do not publish paid PDFs or full-resolution printable product pages.

The gallery supports filters, desktop grids, mobile swiping, and native dialog zoom with close/Escape and focus restoration. Optional matched before/after assets remain supported through `comparison`.

## Video

The native player is mounted near the viewport only when a source is configured. It supports 16:9 framing, poster, controls, inline playback, captions, and a direct-media fallback. No autoplay with sound. Until the final video exists, the page explicitly says “VIDEO PREVIEW COMING SOON.” The supplied six-scene script is retained in `docs/VSL-production-brief.md`; it is a production brief, not generated footage.

## Tracking

The existing Meta integration is preserved and consent gated. It emits one PageView and ViewContent initialization, plus InitiateCheckout for an actual enabled purchase CTA click. The landing page never emits Purchase; verified payment confirmation belongs to Kiwify. No Google Analytics integration was present to preserve.

Tests exercise real configuration and tracking modules with browser stubs, including consent, duplicate initialization, valid checkout requirements, and the absence of fabricated Purchase events. They do not certify delivery to a real Pixel or Kiwify account.

## Hosting export

The existing `public/downloads/Christmas_Kids_Kiwify_Hostinger.zip` is regenerated from the current `dist/` contents, excluding the downloads directory to prevent nesting. It preserves the previous export filename and contains no source, secrets, or paid PDFs. Upload the ZIP contents to the web root for external static hosting. Configure the official checkout and other missing fields before rebuilding an export for live sales.

## Launch requirements

Supply the real checkout URL; ensure Kiwify delivers all 100 pages and the 20 bonus cards at no extra charge; add actual previews, final video, seller identity/contact, license and policies. Confirm real payment methods, final currency, delivery and refund details inside Kiwify.

Browser visual checks at 320, 375, 390, 430, 768, 1024 and 1440px remain outstanding because this environment lacks the required `cua_repl.js` browser controller. No alternative preview server or browser was installed. The existing Site audience is preserved; it has not been made public. Build success and deployment success do not establish paid-traffic readiness.

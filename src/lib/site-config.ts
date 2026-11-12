// Public, non-secret storefront settings. Empty values keep the original "not yet available" fallbacks.
const env = import.meta.env;

function kiwifyUrl(raw?: string): string | null {
  try {
    const u = new URL(raw || "");
    const h = u.hostname;
    const ok = h === "kiwify.com.br" || h.endsWith(".kiwify.com.br") || h === "kiwify.com" || h.endsWith(".kiwify.com");
    return u.protocol === "https:" && ok ? u.href : null;
  } catch {
    return null;
  }
}

export const siteConfig = {
  checkout: kiwifyUrl(env["VITE_KIWIFY_CHECKOUT_URL"]),
  pixel: /^\d{5,20}$/.test(env["VITE_META_PIXEL_ID"] || "") ? (env["VITE_META_PIXEL_ID"] as string) : null,
  contact: (env["VITE_CONTACT_EMAIL"] as string) || "",
  privacy: (env["VITE_PRIVACY_URL"] as string) || "",
  terms: (env["VITE_TERMS_URL"] as string) || "",
  refund: (env["VITE_REFUND_URL"] as string) || "",
};

export { kiwifyUrl };

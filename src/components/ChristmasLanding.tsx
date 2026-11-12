import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowRight, Check, ChevronDown, Download, FileText, Gift, Heart, MonitorOff,
  Printer, Scissors, ShieldCheck, Sparkles, Star, TreePine, X, ZoomIn,
} from "lucide-react";
import { siteConfig as cfg } from "@/lib/site-config";

type Preview = { src: string; alt: string; category: string };
const previews: Preview[] = [];

const themes = [
  "Santa Claus & Elves", "Reindeer & Christmas Animals", "Christmas Trees & Ornaments",
  "Snowmen & Winter Scenes", "Gifts & Gingerbread", "Christmas Cut-Out Designs",
];
const themeIcons = [Gift, Heart, TreePine, Sparkles, Gift, Scissors];
const themeBlurbs = [
  "Jolly faces and festive helpers.", "Christmas friends for little artists.", "Deck the halls with creativity.",
  "A little winter wonder on paper.", "Sweet treats and joyful surprises.", "Color, then cut with a grown-up.",
];
const steps = [
  [Download, "Download your files.", "Receive your digital PDFs through Kiwify after your purchase is confirmed."],
  [Printer, "Print your favorite pages.", "Choose A4 or US Letter and print the designs you want to use."],
  [Scissors, "Color, cut, and create!", "Bring out the crayons and enjoy a festive creative activity. Adult supervision recommended for cutting."],
] as const;
const faqs = [
  ["What is included in the bundle?", "100 Christmas coloring and cut-out designs in digital PDF files, provided in A4 and US Letter formats. Optional checkout additions are separate purchases."],
  ["What ages is it for?", "The bundle is designed for kids ages 4–8. A grown-up should supervise cutting activities."],
  ["What paper sizes can I use?", "Choose the A4 or US Letter PDF for your printer. Paper, ink, crayons, and scissors are not included."],
  ["How will I receive my files?", "Kiwify handles digital delivery after payment confirmation. Follow the access instructions provided by Kiwify for your order."],
  ["Will anything be shipped to me?", "No. This is a digital product. You will receive PDF files to print, not a physical book or printed pages."],
  ["Can I reprint the pages?", "The files are printable PDFs. Reprinting, sharing, and classroom permissions are subject to the seller’s license terms. Confirm the published terms before purchasing; no additional license rights are implied here."],
  ["What payment methods can I use?", "Available payment methods, supported international purchases, and the final currency are displayed in the official Kiwify checkout."],
  ["How do I get help?", "Use the Contact link below when seller support details are published. For an existing order, also check the support information in your Kiwify purchase confirmation."],
  ["What is the refund policy?", "Please review the seller’s published Refund Policy and the terms shown at Kiwify checkout before buying. No refund period or guarantee has been supplied for this page."],
];

declare global {
  interface Window { fbq?: any; _fbq?: any }
}

function loadPixel() {
  if (!cfg.pixel) return;
  if (window.fbq) { window.fbq("consent", "grant"); return; }
  const f: any = function (...a: unknown[]) { f.callMethod ? f.callMethod(...a) : f.queue.push(a); };
  f.queue = []; f.push = f; f.loaded = true; f.version = "2.0";
  window.fbq = f; window._fbq = f;
  const s = document.createElement("script");
  s.async = true; s.src = "https://connect.facebook.net/en_US/fbevents.js";
  document.head.append(s);
  f("consent", "grant"); f("init", cfg.pixel); f("track", "PageView");
  f("track", "ViewContent", { content_name: "Christmas Kids Coloring Bundle", content_ids: ["christmas-kids-bundle"], content_type: "product", value: 18, currency: "USD" });
}

function Cta({ children = "GET INSTANT ACCESS — $18" }: { children?: ReactNode }) {
  return (
    <div className="cta-wrap">
      {cfg.checkout ? (
        <a className="cta" href={cfg.checkout} rel="nofollow">{children}<ArrowRight size={18} /></a>
      ) : (
        <button className="cta" disabled>Purchase not yet available<ArrowRight size={18} /></button>
      )}
      <small><ShieldCheck size={13} /> {cfg.checkout ? "Secure checkout & digital delivery by Kiwify" : "US$18 · Checkout opens when available"}</small>
    </div>
  );
}

function ProductScene() {
  return (
    <div className="product-scene" aria-label="Illustrative product packaging, not a PDF page preview">
      <div className="scene-star s1">✦</div>
      <div className="scene-star s2">✧</div>
      <div className="paper-back p1" />
      <div className="paper-back p2" />
      <div className="book">
        <div className="book-top">A LITTLE CHRISTMAS MAGIC</div>
        <TreePine className="book-tree" strokeWidth={1} />
        <div className="book-script">Christmas</div>
        <div className="book-title">Kids Coloring<br />Bundle</div>
        <div className="book-line" />
        <div className="book-number">100</div>
        <div className="book-desc">COLORING &amp; CUT-OUT PAGES</div>
        <div className="book-bottom">PRINT · COLOR · CUT · CREATE</div>
        <div className="book-snow">✧　✦　✧</div>
      </div>
      <div className="round-badge"><Printer size={22} /><strong>100</strong><span>PRINTABLE<br />PAGES</span></div>
      <span className="pack-label">Illustrative packaging · Digital PDFs</span>
    </div>
  );
}

const Brand = ({ boxed }: { boxed?: boolean }) => (
  <a className="brand" href="#">
    {boxed ? <span className="brand-icon"><TreePine size={24} /></span> : <TreePine />}
    <span>little christmas<span className="brand-sub">BIG LITTLE MEMORIES</span></span>
  </a>
);

export function ChristmasLanding() {
  const [filter, setFilter] = useState("All");
  const [open, setOpen] = useState<number | null>(null);
  const [consent, setConsent] = useState<string | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    try { setConsent(localStorage.getItem("christmas-marketing") || ""); } catch { setConsent(""); }
  }, []);
  useEffect(() => {
    if (consent === "yes") loadPixel();
    else window.fbq?.("consent", "revoke");
  }, [consent]);
  useEffect(() => {
    if (open !== null) dialog.current?.showModal(); else dialog.current?.close();
  }, [open]);

  function saveConsent(v: string) {
    setConsent(v);
    try { localStorage.setItem("christmas-marketing", v); } catch { /* ignore */ }
  }
  const shown = previews.filter((p) => filter === "All" || p.category === filter);
  const links: [string, string][] = [
    ["Contact", cfg.contact ? `mailto:${cfg.contact}` : ""], ["Privacy Policy", cfg.privacy],
    ["Terms of Service", cfg.terms], ["Refund Policy", cfg.refund],
  ];

  return (
    <>
      <div className="announcement"><Sparkles size={13} /> LESS SCREEN TIME. MORE CHRISTMAS MAGIC. <Sparkles size={13} /></div>
      <header>
        <Brand boxed />
        <nav aria-label="Main navigation">
          <a href="#inside">What's inside</a><a href="#how">How it works</a><a href="#faq">FAQs</a>
        </nav>
        <a href="#offer" className="header-cta">Explore the bundle <ArrowRight size={15} /></a>
      </header>
      <main>
        <section className="hero section">
          <div className="hero-copy">
            <div className="eyebrow"><span /> FOR LITTLE HANDS &amp; BIG IMAGINATIONS</div>
            <h1>100 Christmas Coloring Pages for Festive, <em>Screen-Free Fun!</em></h1>
            <p className="lead">Print, color, cut, and create wonderful Christmas moments with 100 festive designs for kids ages 4–8.</p>
            <div className="hero-meta">
              <span><Printer size={17} /> Print at home</span>
              <span><Download size={17} /> Digital download</span>
              <span><Heart size={17} /> Ages 4–8</span>
            </div>
            <div className="price-row"><strong>US$18</strong><span>One little bundle.<br />So many merry moments.</span></div>
            <Cta />
            <a href="#gallery" className="text-link">Take a peek inside <ChevronDown size={15} /></a>
          </div>
          <ProductScene />
        </section>
        <div className="trust-strip">
          <span><FileText /> A4 + US Letter</span><span><MonitorOff /> Screen-free creativity</span>
          <span><Download /> Digital PDF files</span><span><Gift /> One-time payment</span>
        </div>
        <section className="section problem">
          <div>
            <div className="eyebrow">MAKE ROOM FOR THE LITTLE MOMENTS</div>
            <h2>Looking for Creative Christmas Activities for Your Kids?</h2>
          </div>
          <div>
            <p>Between holiday get-togethers, school breaks, and the excitement of Christmas, a simple creative activity can make a lovely difference.</p>
            <p>Bring out the crayons, pick a favorite festive design, and give little imaginations something wonderful to do. Perfect for a cozy afternoon or a creative classroom moment.</p>
            <div className="note"><Heart size={21} /> A printer, a few crayons, and a little time together.</div>
          </div>
        </section>
        <section id="how" className="how section">
          <div className="center">
            <div className="eyebrow">FROM DOWNLOAD TO DELIGHT</div>
            <h2>Christmas fun. As easy as 1, 2, 3.</h2>
            <p>No complicated prep. Just a little everyday creativity.</p>
          </div>
          <div className="steps">
            {steps.map(([Icon, t, d], i) => (
              <article key={t}><span className="step-num">0{i + 1}</span><Icon size={30} /><h3>{t}</h3><p>{d}</p></article>
            ))}
          </div>
        </section>
        <section id="gallery" className="section gallery">
          <div className="center">
            <div className="eyebrow">A PEEK AT THE CHRISTMAS FUN</div>
            <h2>Little pages. Big possibilities.</h2>
            <p>Explore the festive themes waiting for little artists.</p>
          </div>
          <div className="filters" aria-label="Filter previews">
            {["All", ...themes].map((t) => (
              <button key={t} onClick={() => setFilter(t)} aria-pressed={filter === t}>{t === "All" ? "All themes" : t}</button>
            ))}
          </div>
          {shown.length ? (
            <div className="preview-grid">
              {shown.map((p) => (
                <button key={p.src} className="preview" onClick={() => setOpen(previews.indexOf(p))}>
                  <img src={p.src} alt={p.alt} loading="lazy" width="400" height="520" />
                  <span><ZoomIn size={16} /> Enlarge preview</span>
                </button>
              ))}
            </div>
          ) : (
            <div className="preview-pending">
              <FileText size={35} />
              <h3>{filter === "All" ? "Actual page previews are coming soon" : filter}</h3>
              <p>Product previews will be added from the original PDF files.<br />The decorative packaging above is an illustration.</p>
            </div>
          )}
          <dialog ref={dialog} onCancel={() => setOpen(null)} onClick={(e) => { if (e.target === e.currentTarget) setOpen(null); }}>
            <button className="close" aria-label="Close preview" onClick={() => setOpen(null)}><X /></button>
            {open !== null && previews[open] && <img src={previews[open].src} alt={previews[open].alt} />}
          </dialog>
        </section>
        <section className="benefits">
          <div className="section">
            <div className="eyebrow">THOUGHTFULLY SIMPLE. WONDERFULLY FESTIVE.</div>
            <h2>More creating.<br /><em>More Christmas together.</em></h2>
            <div className="benefit-grid">
              {["100 printable Christmas designs", "Fun screen-free activities", "A4 and US Letter formats", "Easy-to-print PDFs", "Great for home and classroom use", "One-time payment & digital delivery"].map((b) => (
                <div key={b}><Check size={18} />{b}</div>
              ))}
            </div>
          </div>
        </section>
        <section id="inside" className="section">
          <div className="center">
            <div className="eyebrow">ONE BUNDLE. A WHOLE LOT OF CHRISTMAS.</div>
            <h2>Meet their new festive favorites.</h2>
            <p>100 coloring and cut-out designs across six Christmas themes.</p>
          </div>
          <div className="category-grid">
            {themes.map((t, i) => {
              const Icon = themeIcons[i] ?? Gift;
              return (
                <article key={t}>
                  <span className="category-icon"><Icon size={30} strokeWidth={1.3} /></span>
                  <span className="category-number">0{i + 1}</span>
                  <h3>{t}</h3><p>{themeBlurbs[i]}</p>
                </article>
              );
            })}
          </div>
        </section>
        <section className="section comparison">
          <div>
            <div className="eyebrow">LET THEIR IMAGINATION TAKE THE LEAD</div>
            <h2>From a simple page<br />to <em>their own little masterpiece.</em></h2>
            <p>Red reindeer? Rainbow Christmas trees? Every little artist gets to make Christmas their own.</p>
          </div>
          <div>
            <div className="creative-note">
              <span>✧</span>
              <h3>A little color.<br />A lot of imagination.</h3>
              <p>Before-and-after previews will appear here once the original artwork is supplied.</p>
            </div>
          </div>
        </section>
        <section id="offer" className="offer section">
          <div className="offer-intro">
            <div className="eyebrow">THE CHRISTMAS KIDS COLORING BUNDLE</div>
            <h2>Make This Christmas a Little <em>More Colorful!</em></h2>
            <p>A ready-to-print collection for the cozy, creative moments that make the season feel special.</p>
            <div className="offer-decoration"><TreePine size={88} strokeWidth={0.7} /><Star size={22} /><Gift size={56} strokeWidth={0.8} /></div>
          </div>
          <div className="offer-card">
            <span className="offer-tag">100 PRINTABLE PAGES</span>
            <h3>Your festive creativity kit</h3>
            <ul>
              {["100 Christmas coloring & cut-out designs", "Digital PDF files — no physical shipping", "A4 + US Letter printing formats", "Made for kids ages 4–8", "One-time purchase"].map((l) => (
                <li key={l}><Check size={17} />{l}</li>
              ))}
            </ul>
            <div className="offer-price">US$18<span>USD · One-time payment</span></div>
            <Cta>YES! I WANT MY CHRISTMAS BUNDLE!</Cta>
            <p className="currency-note">Buying from Australia? Your checkout currency and any conversion are shown by Kiwify before payment. No fixed AUD conversion is promised.</p>
          </div>
          <div className="extras">
            <Gift size={20} />
            <p><strong>A little extra Christmas creativity?</strong> Optional additions may be offered at Kiwify checkout: Christmas Nativity Coloring Bundle (50 Bible-inspired pages) — US$9, and Christmas Coloring Cards Kit (20 greeting cards) — US$5. Sold separately; not included in the US$18 bundle.</p>
          </div>
        </section>
        <section id="faq" className="section faq">
          <div className="center">
            <div className="eyebrow">A FEW HELPFUL DETAILS</div>
            <h2>Before the crayons come out.</h2>
          </div>
          {faqs.map(([q, a]) => (
            <details key={q}><summary>{q}<ChevronDown size={18} /></summary><p>{a}</p></details>
          ))}
        </section>
        <section className="final-cta">
          <div className="eyebrow">PRINT A LITTLE JOY THIS CHRISTMAS</div>
          <h2>Ready to Create Colorful<br />Christmas Memories?</h2>
          <p>The best little moments start with a little imagination.</p>
          <Cta>GET MY 100 CHRISTMAS PRINTABLES — $18</Cta>
          <span className="final-fine">100 designs · Ages 4–8 · A4 &amp; US Letter · Digital PDFs</span>
        </section>
      </main>
      <footer>
        <div className="footer-top">
          <Brand />
          <p>A little creativity. A little togetherness.<br />A more colorful Christmas.</p>
        </div>
        <div className="footer-links">
          {links.map(([label, href]) =>
            href ? <a key={label} href={href}>{label}</a> : (
              <button key={label} onClick={() => {
                const el = document.getElementById("policy-note");
                el?.scrollIntoView({ behavior: "smooth" }); el?.focus();
              }}>{label}</button>
            ),
          )}
          <a href="#digital">Digital Product Information</a>
          {cfg.pixel && <button onClick={() => saveConsent("")}>Cookie preferences</button>}
        </div>
        <p id="digital">Digital product only. No physical items are shipped. Payments and PDF delivery are handled by Kiwify.</p>
        <p id="policy-note" tabIndex={-1}>Seller contact, privacy, license, and refund details have not yet been published. Please review these details before purchase.</p>
      </footer>
      {cfg.pixel && consent === "" && (
        <aside className="consent" aria-label="Marketing cookie preferences">
          <p>Allow Meta marketing cookies to help us understand visits? Optional tracking stays off until you agree.</p>
          <button onClick={() => saveConsent("no")}>Decline</button>
          <button onClick={() => saveConsent("yes")}>Accept</button>
        </aside>
      )}
    </>
  );
}

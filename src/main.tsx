import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight, Check, ChevronDown, Clock, Download, Gift, Heart, Mail,
  MonitorOff, Palette, Printer, ShieldCheck, Sparkles, Star, TreePine,
  Users, FileText, Smile, Menu, X,
} from 'lucide-react';
import { config, getCheckoutUrl, product } from './config';
import { enablePixel, trackCheckout } from './pixel';
import { ProductShowcase, VslSection } from './components/Media';
import { Snow } from './components/Snow';
import './style.css';

type CTAProps = { children?: React.ReactNode; compact?: boolean; className?: string };
function PurchaseCTA({ children = 'YES! GET MY CHRISTMAS BUNDLE NOW 🎄', compact = false, className = '' }: CTAProps) {
  const href = getCheckoutUrl();
  return (
    <div className={`purchase-cta ${compact ? 'purchase-cta--compact' : ''} ${className}`}>
      {/* Without a Kiwify link the button scrolls to the offer section instead of being dead. */}
      <a className="cta" href={href ?? '#offer'} onClick={href ? trackCheckout : undefined} rel="nofollow">
        <span>{children}</span>
        <ArrowRight size={18} aria-hidden="true" />
      </a>
      {!compact && (
        <div className="cta-trust-badge">
          <ShieldCheck size={14} aria-hidden="true" />
          <span>{href ? 'Secure Kiwify checkout · Instant digital download · 20 free cards included' : 'Kiwify checkout coming soon · 20 free bonus cards included'}</span>
        </div>
      )}
    </div>
  );
}

function daysUntilChristmas(now = new Date()) {
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  const christmas = new Date(now.getFullYear(), 11, 25);
  return Math.round((christmas.getTime() - today.getTime()) / 86_400_000);
}

function useNow(intervalMs = 1000) {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), intervalMs);
    return () => window.clearInterval(id);
  }, [intervalMs]);
  return now;
}

function ChristmasCountdown({ now }: { now: Date }) {
  const remaining = Math.max(0, new Date(now.getFullYear(), 11, 25).getTime() - now.getTime());
  const total = Math.floor(remaining / 1000);
  const parts: [number, string][] = [
    [Math.floor(total / 86400), 'Days'],
    [Math.floor((total % 86400) / 3600), 'Hours'],
    [Math.floor((total % 3600) / 60), 'Min'],
    [total % 60, 'Sec'],
  ];
  return (
    <div className="countdown" role="timer" aria-label={`${parts[0][0]} days and ${parts[1][0]} hours until Christmas`}>
      {parts.map(([value, label], index) => (
        <React.Fragment key={label}>
          {index > 0 && <span className="countdown-sep" aria-hidden="true">:</span>}
          <span className="countdown-box" aria-hidden="true">
            <span className="countdown-value">{String(value).padStart(2, '0')}</span>
            <span className="countdown-label">{label}</span>
          </span>
        </React.Fragment>
      ))}
    </div>
  );
}

function UrgencyBanner() {
  const now = useNow();
  const days = daysUntilChristmas(now);
  const headline = days > 1 ? <>Only <span className="urgency-count">{days} days</span> until Christmas!</>
    : days === 1 ? <>Christmas is <span className="urgency-count">tomorrow!</span></>
    : days === 0 ? <>It&apos;s <span className="urgency-count">Christmas Day!</span></>
    : <>Keep the <span className="urgency-count">holiday magic</span> going!</>;
  return (
    <div className="urgency-banner" role="note">
      <div className="urgency-head">
        <Clock size={26} className="urgency-icon" aria-hidden="true" />
        <strong className="urgency-title">{headline}</strong>
      </div>
      {days > 0 && <ChristmasCountdown now={now} />}
      <div className="urgency-foot">
        <span className="urgency-text">Download now and your kids can start coloring <b>in the next 5 minutes</b>.</span>
        <span className="urgency-pointer" aria-hidden="true">👇</span>
      </div>
    </div>
  );
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand ${light ? 'brand--light' : ''}`} href="#top" aria-label="Little Christmas — back to top">
      <span className="brand-mark"><TreePine size={24} strokeWidth={1.5} aria-hidden="true" /></span>
      <span>little christmas<span className="brand-caption">BIG LITTLE MEMORIES</span></span>
    </a>
  );
}

function ProductVisual({ small = false }: { small?: boolean }) {
  return (
    <figure className={`product-visual ${small ? 'product-visual--small' : ''}`}>
      <div className="product-visual-frame">
        <img
          src="/images/christmas-coloring-bundle.webp"
          alt="Christmas Kids Coloring Bundle with 100 printable coloring pages, cut-out activities, and bonus cards"
          width="1024"
          height="682"
          srcSet="/images/christmas-coloring-bundle-420.webp 420w, /images/christmas-coloring-bundle-700.webp 700w, /images/christmas-coloring-bundle-1100.webp 1024w, /images/christmas-coloring-bundle.webp 1024w"
          sizes={small ? "(max-width: 767px) calc(100vw - 44px), 480px" : "(max-width: 767px) calc(100vw - 44px), (max-width: 1220px) 48vw, 620px"}
          fetchPriority={small ? 'auto' : 'high'}
          loading={small ? 'lazy' : 'eager'}
        />
        <div className="product-visual-footer">
          <span><FileText size={13} aria-hidden="true" /> High-Resolution PDF</span>
          <span><Printer size={13} aria-hidden="true" /> A4 & US Letter Sizes</span>
          <span><Download size={13} aria-hidden="true" /> Instant Download</span>
        </div>
      </div>
      <figcaption className="product-visual-note">
        Includes 100 printable coloring & cut-out pages plus 20 bonus cards for easy home printing.
      </figcaption>
    </figure>
  );
}

const keyHighlights = [
  '100 Christmas Coloring Pages (Santa, reindeer, trees, snowmen & more)',
  '20 FREE Foldable Christmas Cards (Kids can color, sign & gift)',
  '120 Total Festive Printables in standard A4 and US Letter PDFs',
  'Unlimited Home Printing — print as many copies as your family needs',
  'Specially designed for children ages 4–8 with clean, engaging outlines',
];

type BenefitItem = {
  title: string;
  image?: string;
  imageSrcSet?: string;
  alt?: string;
  Icon?: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string; 'aria-hidden'?: boolean | 'true' | 'false' }>;
  tag?: string;
  text?: string;
};

const benefits: BenefitItem[] = [
  {
    image: '/images/benefit-screen-free.webp',
    imageSrcSet: '/images/benefit-screen-free-400.webp 400w, /images/benefit-screen-free-600.webp 600w, /images/benefit-screen-free.webp 1024w',
    alt: 'Happy father and young daughter coloring Christmas pages together with holiday tree',
    title: 'Peaceful, Screen-Free Holiday Magic',
  },
  {
    image: '/images/benefit-family.webp',
    imageSrcSet: '/images/benefit-family-400.webp 400w, /images/benefit-family-600.webp 600w, /images/benefit-family.webp 1024w',
    alt: 'Happy children and teacher coloring Christmas drawings together at the table',
    title: 'Warm Memories Made Around the Table',
  },
  {
    image: '/images/benefit-print.webp',
    imageSrcSet: '/images/benefit-print-400.webp 400w, /images/benefit-print-600.webp 600w, /images/benefit-print.webp 1024w',
    alt: 'Smiling mother and young boy holding a colorful homemade Christmas card',
    title: 'Download in Seconds, Print Anytime',
  },
];

const faqs = [
  [
    'Is this a physical product or a digital download?',
    'This is a 100% digital printable collection. Nothing will be shipped to your physical address. Immediately after your payment is confirmed, you receive instant access to download the high-resolution PDF files to print right from your home or local copy shop.',
  ],
  [
    'What exactly is included in this bundle?',
    'You receive 100 Christmas coloring pages featuring delightful holiday themes (Santa, reindeer, snowmen, Christmas trees, gingerbread, and winter wonderlands) PLUS 20 foldable Christmas greeting cards as an included free bonus — giving you 120 festive printables in total.',
  ],
  [
    'Are the 20 Christmas greeting cards really free?',
    'Yes, absolutely! The 20 printable Christmas cards are included with your purchase of the 100 Christmas Coloring Pages at no additional charge. There are no surprise fees or add-on costs.',
  ],
  [
    'What paper sizes and printer equipment do I need?',
    'We provide the collection in both standard A4 and US Letter formats, so you can easily choose the size that fits your home printer paper. You only need a standard home printer and your kids’ favorite crayons, colored pencils, or washable markers.',
  ],
  [
    'Can I print the pages more than once?',
    'Yes! That is one of the biggest benefits of this digital bundle. For your own family’s personal use, you can print any page as many times as you like. If siblings want to color the exact same Santa illustration or a page needs a fresh start, simply print another copy.',
  ],
  [
    'What age range is this collection best suited for?',
    'The illustrations are specially designed for children ages 4 to 8. They feature clean, charming outlines with a wonderful balance of detail that is exciting to color without feeling frustrating or overwhelming for little hands.',
  ],
  [
    'How do I receive access to my files after purchasing?',
    'Payment and file delivery are securely handled by Kiwify. Once your payment is approved, you will receive an immediate confirmation email with your direct download link so you can start printing right away.',
  ],
  [
    'What payment methods and policies apply?',
    'All transactions are handled through Kiwify’s official secure checkout. Available payment methods, regional taxes, and the seller’s refund terms are clearly displayed in the checkout before you confirm your order.',
  ],
];

function App() {
  const [consent, setConsent] = useState(() => {
    try {
      return localStorage.getItem('christmas-marketing') || '';
    } catch {
      return '';
    }
  });
  const [footerVisible, setFooterVisible] = useState(false);
  const footer = useRef<HTMLElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [chaserDismissed, setChaserDismissed] = useState(() => {
    try { return sessionStorage.getItem('chaser-dismissed') === '1'; } catch { return false; }
  });

  // The chaser appears as soon as the visitor starts scrolling and then stays put.
  const [pastHero, setPastHero] = useState(false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setPastHero(window.scrollY > 120);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  function dismissChaser() {
    setChaserDismissed(true);
    try { sessionStorage.setItem('chaser-dismissed', '1'); } catch { /* Session preference only. */ }
  }

  useEffect(() => {
    if (!menuOpen) return;
    const close = (event: KeyboardEvent) => {if (event.key === 'Escape') setMenuOpen(false);};
    const closeOnWide = () => {if (window.innerWidth > 1100) setMenuOpen(false);};
    window.addEventListener('keydown', close);
    window.addEventListener('resize', closeOnWide);
    return () => {window.removeEventListener('keydown', close); window.removeEventListener('resize', closeOnWide);};
  }, [menuOpen]);

  useEffect(() => {
    if (consent === 'yes') enablePixel();
    else window.fbq?.('consent', 'revoke');
  }, [consent]);

  useEffect(() => {
    if (!footer.current || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting));
    observer.observe(footer.current);
    return () => observer.disconnect();
  }, []);

  function chooseConsent(value: string) {
    setConsent(value);
    try {
      localStorage.setItem('christmas-marketing', value);
    } catch {
      /* Marketing remains optional. */
    }
  }

  const consentOpen = Boolean(config.pixel && !consent);

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>

      {/* Top Value Banner */}
      <div id="top" className="announcement">
        <Sparkles size={13} aria-hidden="true" />
        <span>HOLIDAY SPECIAL · 100 CHRISTMAS COLORING PAGES + 20 FREE CARDS · INSTANT DIGITAL DOWNLOAD</span>
        <Sparkles size={13} aria-hidden="true" />
      </div>

      {/* Main Header */}
      <header className="site-header site-header--festive">
        <Snow />
        <Brand />
        <nav id="main-nav" aria-label="Main navigation" className={menuOpen ? 'is-open' : undefined} onClick={event => {if ((event.target as HTMLElement).closest('a')) setMenuOpen(false);}}>
          <a href="#inside">What’s Included</a>
          <a href="#bonus">Free Bonus Cards</a>
          <a href="#benefits">Why Parents Love It</a>
          <a href="#how">How It Works</a>
          <a href="#faq">FAQs</a>
        </nav>
        <a href="#offer" className="header-link">
          <span>Get The Bundle · {product.formattedPrice}</span>
          <ArrowRight size={15} aria-hidden="true" />
        </a>
        <button type="button" className="menu-toggle" aria-controls="main-nav" aria-expanded={menuOpen} aria-label={menuOpen ? 'Close menu' : 'Open menu'} onClick={() => setMenuOpen(open => !open)}>
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </header>

      <main id="main">
        {/* HERO SECTION — FIRST SCREEN */}
        <section className="hero section" aria-labelledby="hero-title">
          <div className="hero-intro">
            <div className="hero-eyebrow">
              <span className="eyebrow-dot" />
              <span>DIGITAL PRINTABLE COLLECTION · FOR KIDS AGES 4–8</span>
            </div>

            <h1 id="hero-title">
              Delight Your Kids with 100 Christmas Coloring Pages — and Enjoy Hours of <em>Calm, Screen-Free Fun.</em>
            </h1>

            <p className="hero-lead">
              <strong>PLUS 20 foldable holiday greeting cards included completely free!</strong>
            </p>

            <div className="hero-checklist">
              <div className="hero-checklist-item">
                <Check size={18} className="check-icon" aria-hidden="true" />
                <span><strong>100 Full-Size Coloring Pages:</strong> Santa, reindeer, snowmen, trees & holiday treats</span>
              </div>
              <div className="hero-checklist-item hero-checklist-item--bonus">
                <Gift size={18} className="bonus-icon" aria-hidden="true" />
                <span><strong>FREE BONUS: 20 Holiday Cards</strong> to gift to the family</span>
              </div>
              <div className="hero-checklist-item">
                <Printer size={18} className="check-icon" aria-hidden="true" />
                <span><strong>Print in Minutes at Home:</strong> Standard A4 & US Letter high-res PDFs</span>
              </div>
              <div className="hero-checklist-item">
                <Smile size={18} className="check-icon" aria-hidden="true" />
                <span><strong>Print as Many as You Need:</strong> Ideal for siblings, playdates & holiday visits</span>
              </div>
            </div>

            <div className="hero-price-box">
              <div className="price-tag">
                <span className="price-label">Complete Holiday Bundle</span>
                <strong className="price-amount">{product.formattedPrice}</strong>
                <span className="price-terms">USD · One-time payment · Instant access</span>
              </div>
              <div className="price-divider" aria-hidden="true" />
              <div className="price-reassurance">
                <span><Check size={14} aria-hidden="true" /> All 120 printables included</span>
                <span><Check size={14} aria-hidden="true" /> No recurring fees or subscriptions</span>
                <span><Check size={14} aria-hidden="true" /> Ready to print immediately</span>
              </div>
            </div>

            <UrgencyBanner />
            <PurchaseCTA className="hero-cta cta-attention">YES! GET MY CHRISTMAS BUNDLE (US$18) 🎄</PurchaseCTA>
          </div>

          <div className="hero-visual-col">
            <ProductVisual />
          </div>
        </section>

        {/* TRUST & PRACTICAL VALUE STRIP */}
        <div className="reassurance" aria-label="Key features">
          <span><Download size={19} aria-hidden="true" /> <strong>Instant Download</strong> (PDF)</span>
          <span><Gift size={19} aria-hidden="true" /> <strong>20 Free Bonus Cards</strong></span>
          <span><MonitorOff size={19} aria-hidden="true" /> <strong>100% Screen-Free Fun</strong></span>
          <span><Clock size={19} aria-hidden="true" /> <strong>Print Anytime, Forever</strong></span>
        </div>

        {/* WHAT'S INSIDE / SHOWCASE */}
        <ProductShowcase />

        {/* OPTIONAL VSL SECTION */}
        <VslSection />

        {/* FREE BONUS SECTION */}
        <section id="bonus" className="bonus-section" aria-labelledby="bonus-title">
          <div className="section bonus-layout">
            <div className="bonus-art-card bonus-art-card--image">
              <img
                className="bonus-art-image"
                src="/images/bonus-christmas-cards.webp"
                alt="20 free bonus Christmas cards with ready-written messages, shown partially colored with Santa, a Christmas tree and a reindeer, free with the 100 coloring page bundle"
                width="1024"
                height="1024"
                loading="lazy"
                decoding="async"
              />
            </div>

            <div className="bonus-copy">
              <div className="eyebrow">
                <Gift size={15} aria-hidden="true" />
                <span>SPECIAL HOLIDAY BONUS ($0 EXTRA)</span>
              </div>
              <h2 id="bonus-title">
                Give Your Kids the Joy of <em>Gifting Their Own Art!</em>
              </h2>
              <h3>Get 20 Printable Foldable Christmas Cards — Included 100% Free</h3>
              <p>
                Kids don’t just love coloring — they adore making personal presents for the people they love! Along with your 100 coloring sheets, you will also receive 20 charming printable Christmas greeting cards at absolutely no extra cost.
              </p>
              <p>
                Each card features a sweet holiday illustration on the front for your child to color, with space inside for a handwritten message. They make heartwarming, unforgettable keepsakes for grandparents, teachers, aunts, uncles, and school friends!
              </p>

              <div className="bundle-equation">
                <div>
                  <strong>100</strong>
                  <span>Coloring Pages</span>
                </div>
                <b>+</b>
                <div className="equation-highlight">
                  <strong>20 FREE</strong>
                  <span>Holiday Cards</span>
                </div>
                <b>=</b>
                <div className="equation-total">
                  <strong>120</strong>
                  <span>Festive Printables</span>
                </div>
              </div>

              <PurchaseCTA>CLAIM MY 100 PAGES + 20 FREE CARDS 🎁</PurchaseCTA>
            </div>
          </div>
        </section>

        {/* BENEFITS SECTION */}
        <section id="benefits" className="section benefits-section" aria-labelledby="benefits-title">
          <div className="section-heading">
            <div className="eyebrow">BUILT FOR REAL FAMILY MOMENTS</div>
            <h2 id="benefits-title">
              Less Screen Time.<br />
              <em>More Christmas Warmth.</em>
            </h2>
            <p>
              When the weather is chilly and the holiday excitement builds, give your children an activity that nurtures imagination, calms the room, and creates genuine smiles.
            </p>
          </div>

          <div className="benefit-grid">
            {benefits.map(({ Icon, tag, title, text, image, imageSrcSet, alt }) => (
              <article key={title} className={`benefit-card ${image ? 'benefit-card--media' : ''}`}>
                {image ? (
                  <>
                    <div className="benefit-card-cover">
                      <img
                        src={image}
                        srcSet={imageSrcSet}
                        sizes="(max-width: 767px) calc(100vw - 48px), (max-width: 1024px) 45vw, 260px"
                        alt={alt || title}
                        loading="lazy"
                        width="400"
                        height="267"
                      />
                    </div>
                    <div className="benefit-card-body">
                      <h3>{title}</h3>
                      {text && <p>{text}</p>}
                    </div>
                  </>
                ) : (
                  <>
                    {tag && <span className="benefit-badge">{tag}</span>}
                    {Icon && (
                      <span className="benefit-icon">
                        <Icon size={26} strokeWidth={1.5} aria-hidden="true" />
                      </span>
                    )}
                    <h3>{title}</h3>
                    {text && <p>{text}</p>}
                  </>
                )}
              </article>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section id="how" className="how-section" aria-labelledby="how-title">
          <div className="section">
            <div className="section-heading">
              <div className="eyebrow">SIMPLE & EFFORTLESS</div>
              <h2 id="how-title">
                From Checkout to Coloring in <em>3 Easy Steps</em>
              </h2>
              <p>No waiting days for postal delivery or paying shipping fees. Get started right away.</p>
            </div>

            <ol className="steps">
              {[
                {
                  Icon: ShieldCheck,
                  step: '01',
                  title: 'Secure One-Time Purchase',
                  text: 'Complete your purchase through Kiwify’s encrypted checkout with your preferred payment method.',
                },
                {
                  Icon: Download,
                  step: '02',
                  title: 'Instant Download',
                  text: 'Access your high-resolution A4 and US Letter PDF files immediately via the download link sent to your email.',
                },
                {
                  Icon: Palette,
                  step: '03',
                  title: 'Print, Color & Smile!',
                  text: 'Pick your child’s favorite pages, print on standard paper or cardstock, and let the holiday creativity flow!',
                },
              ].map(({ Icon, step, title, text }) => (
                <li key={title} className="step-item">
                  <div className="step-header">
                    <span className="step-icon"><Icon size={26} strokeWidth={1.5} aria-hidden="true" /></span>
                    <span className="step-number">{step}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </li>
              ))}
            </ol>

            <p className="how-footnote">
              Digital product only. Download files immediately upon purchase and print at home. No physical materials shipped.
            </p>
          </div>
        </section>

        {/* MAIN OFFER CARD SECTION */}
        <section id="offer" className="section offer-section" aria-labelledby="offer-title">
          <div className="offer-story">
            <div className="eyebrow">EVERYTHING YOU NEED FOR THE HOLIDAYS</div>
            <h2 id="offer-title">
              Your Complete<br />
              <em>Christmas Kids Coloring Bundle</em>
            </h2>
            <p>
              100 charming Christmas coloring sheets PLUS 20 printable Christmas cards. Everything is ready to print in standard paper sizes for endless creative afternoons throughout the festive season.
            </p>
            <ProductVisual small />
          </div>

          <div className="offer-card">
            <div className="offer-card-top">
              <TreePine size={20} strokeWidth={1.5} aria-hidden="true" />
              <span>THE ALL-IN-ONE CHRISTMAS PRINTABLE BUNDLE</span>
            </div>

            <h3>
              100 Christmas Coloring Pages<br />
              <em>+ 20 FREE Christmas Cards</em>
            </h3>

            <p className="offer-card-desc">
              Instant digital download bundle containing 120 festive printables formatted in both A4 and US Letter sizes.
            </p>

            <ul className="offer-feature-list">
              {keyHighlights.map((item, idx) => (
                <li key={idx} className={idx === 1 ? 'offer-item--highlight' : ''}>
                  <Check size={18} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="offer-price-container">
              <div className="offer-price-meta">
                <span className="offer-price-label">One-Time Payment</span>
                <span className="offer-price-note">All 120 printables included</span>
              </div>
              <strong className="offer-price-val">{product.formattedPrice}</strong>
            </div>

            <UrgencyBanner />
            <PurchaseCTA className="cta-attention">YES! SEND ME MY CHRISTMAS BUNDLE NOW!</PurchaseCTA>

            <div className="offer-fine">
              <ShieldCheck size={16} aria-hidden="true" />
              <p>
                Payment and digital file delivery are processed securely through Kiwify. Exact payment options and currency conversion are displayed at checkout.
              </p>
            </div>
          </div>
        </section>

        {/* FAQ SECTION */}
        <section id="faq" className="section faq-section" aria-labelledby="faq-title">
          <div className="section-heading">
            <div className="eyebrow">HAVE QUESTIONS? WE’VE GOT ANSWERS</div>
            <h2 id="faq-title">Frequently Asked <em>Questions</em></h2>
            <p>Everything you need to know before the crayons come out.</p>
          </div>

          <div className="faq-list">
            {faqs.map(([question, answer]) => (
              <details key={question} className="faq-item">
                <summary>
                  <span>{question}</span>
                  <ChevronDown size={20} aria-hidden="true" />
                </summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        {/* FINAL CLOSING CTA SECTION */}
        <section className="final-section" aria-labelledby="final-title">
          <div className="final-sprig" aria-hidden="true">
            <TreePine size={140} strokeWidth={0.6} />
          </div>
          <div className="section final-layout">
            <div className="final-copy">
              <div className="eyebrow">MAKE THIS HOLIDAY SEASON EXTRA SPECIAL</div>
              <h2 id="final-title">
                Make This Christmas<br />
                a Little <em>More Colorful!</em>
              </h2>
              <p>
                Join families enjoying screen-free holiday joy. 100 adorable coloring pages, 20 free foldable cards, and endless creative cheer ready to print in minutes.
              </p>
              <PurchaseCTA>GET MY CHRISTMAS BUNDLE + FREE BONUS</PurchaseCTA>
              <span className="final-price">
                {product.formattedPrice} USD · 120 Total Festive Printables · One-Time Purchase
              </span>
            </div>

            <div className="final-bundle">
              <Gift size={42} strokeWidth={1.2} aria-hidden="true" />
              <strong>
                100 <span>+ 20 FREE CARDS</span>
              </strong>
              <p>Christmas Coloring Pages & Bonus Greeting Cards</p>
              <span className="final-bundle-sub">A4 & US LETTER PDFS · INSTANT DOWNLOAD</span>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer ref={footer} className="site-footer">
        <div className="footer-top">
          <Brand />
          <p>
            A little creativity. A little family togetherness.<br />
            A more colorful, joyful Christmas.
          </p>
        </div>

        <div className="footer-bottom">
          <div className="footer-links">
            {config.contact && (
              <a href={`mailto:${config.contact}`}>
                <Mail size={13} aria-hidden="true" />
                <span>Contact</span>
              </a>
            )}
            {[
              ['Privacy Policy', config.privacy],
              ['Terms of Service', config.terms],
              ['Refund Policy', config.refund],
            ].map(([label, url]) => url && <a href={url} key={label}>{label}</a>)}
            <a href="#digital">Digital Product Information</a>
            {config.pixel && (
              <button type="button" onClick={() => chooseConsent('')}>
                Cookie Preferences
              </button>
            )}
          </div>

          <p id="digital">
            Digital product only. No physical goods are shipped. Payments and secure file delivery are provided through Kiwify.
          </p>

          {(!config.contact || !config.privacy || !config.terms || !config.refund) && (
            <p id="policy-note">
              Seller contact, license, privacy, and refund details must be provided before live checkout opens.
            </p>
          )}

          <span className="copyright">
            © {new Date().getFullYear()} Little Christmas · Christmas Kids Coloring Bundle. All rights reserved.
          </span>
        </div>
      </footer>

      {/* FLOATING PURCHASE CHASER (all screen sizes) */}
      {!chaserDismissed && (() => {
        const hidden = !pastHero || consentOpen;
        const days = daysUntilChristmas();
        return (
          <aside
            className={`purchase-chaser ${hidden ? 'purchase-chaser--hidden' : ''} ${footerVisible ? 'purchase-chaser--at-footer' : ''}`}
            aria-label="Quick purchase"
            inert={hidden ? true : undefined}
          >
            <button type="button" className="purchase-chaser-close" aria-label="Hide quick purchase" onClick={dismissChaser}>
              <X size={14} aria-hidden="true" />
            </button>
            <div className="purchase-chaser-head">
              <span className="purchase-chaser-icon" aria-hidden="true"><Gift size={22} /></span>
              <div>
                <strong>100 Pages + 20 FREE Cards</strong>
                <span>{product.formattedPrice} one-time{days > 0 ? <> · <b>{days} days</b> to Christmas</> : ''}</span>
              </div>
            </div>
            <PurchaseCTA compact className="cta-attention">GET MY BUNDLE NOW 🎄</PurchaseCTA>
          </aside>
        );
      })()}

      {/* COOKIE CONSENT BANNER */}
      {consentOpen && (
        <aside className="consent" aria-label="Marketing cookie preferences">
          <div>
            <strong>Your Cookie Preferences</strong>
            <p>
              Allow Meta marketing cookies to help us measure page visits? Optional tracking stays disabled until you choose to accept.
            </p>
          </div>
          <div className="consent-actions">
            <button type="button" onClick={() => chooseConsent('no')}>Decline</button>
            <button type="button" onClick={() => chooseConsent('yes')}>Accept</button>
          </div>
        </aside>
      )}
    </>
  );
}

createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

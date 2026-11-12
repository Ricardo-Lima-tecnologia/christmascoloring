import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowRight, Check, ChevronDown, Download, Gift, Heart, Mail,
  MonitorOff, Palette, Printer, ShieldCheck, Sparkles, TreePine,
} from 'lucide-react';
import { config, getCheckoutUrl, product } from './config';
import { enablePixel, trackCheckout } from './pixel';
import { ProductShowcase, VslSection } from './components/Media';
import './style.css';

type CTAProps = { children?: React.ReactNode; compact?: boolean; className?: string };
function PurchaseCTA({ children = 'YES! I WANT MY CHRISTMAS BUNDLE 🎄', compact = false, className = '' }: CTAProps) {
  const href = getCheckoutUrl();
  return <div className={`purchase-cta ${compact ? 'purchase-cta--compact' : ''} ${className}`}>
    {href ? <a className="cta" href={href} onClick={trackCheckout} rel="nofollow">{children}<ArrowRight size={18} aria-hidden="true" /></a>
      : <button className="cta" type="button" disabled>{children}<ArrowRight size={18} aria-hidden="true" /></button>}
    {!compact && <small><ShieldCheck size={13} aria-hidden="true" />{href ? 'Secure Kiwify checkout · Free bonus included' : 'Kiwify checkout coming soon · Free bonus included'}</small>}
  </div>;
}
function Brand({ light = false }: { light?: boolean }) {
  return <a className={`brand ${light ? 'brand--light' : ''}`} href="#top" aria-label="Little Christmas — back to top">
    <span className="brand-mark"><TreePine size={25} strokeWidth={1.4} aria-hidden="true" /></span>
    <span>little christmas<span className="brand-caption">BIG LITTLE MEMORIES</span></span>
  </a>;
}
function OfferSummary() {
  return <div className="offer-summary">
    <span><Check size={17} aria-hidden="true" /><strong>100</strong> Christmas Coloring Pages</span>
    <span><Gift size={17} aria-hidden="true" /><strong>+ 20 FREE</strong> Christmas Cards</span>
    <div className="offer-total"><Sparkles size={14} aria-hidden="true" /> 120 festive printables. One magical bundle.</div>
  </div>;
}
function ProductVisual({ small = false }: { small?: boolean }) {
  return <figure className={`product-visual ${small ? 'product-visual--small' : ''}`}>
    <div className="product-photo">
      <img src="/images/christmas-workshop.webp" alt="Illustrative Christmas craft scene with coloring sheets, cards, crayons, and festive decorations" width="1400" height="933" srcSet="/images/christmas-workshop-420.webp 420w, /images/christmas-workshop-700.webp 700w, /images/christmas-workshop.webp 1400w" sizes={small ? "(max-width: 767px) calc(100vw - 44px), 440px" : "(max-width: 767px) calc(100vw - 44px), (max-width: 1220px) 45vw, 550px"} fetchPriority={small ? 'auto' : 'high'} loading={small ? 'lazy' : 'eager'} />
      <div className="photo-label"><TreePine size={15} aria-hidden="true" /> THE CHRISTMAS COLORING COLLECTION</div>
      <div className="bonus-seal"><Gift size={22} strokeWidth={1.3} aria-hidden="true" /><strong>20 FREE</strong><span>CHRISTMAS CARDS</span></div>
      <div className="photo-caption"><span><strong>100</strong> coloring pages</span><i>+</i><span><strong>20</strong> free cards</span></div>
    </div>
    <figcaption>Illustrative holiday scene. Product artwork may differ.</figcaption>
  </figure>;
}
const benefits = [
  { Icon: MonitorOff, title: 'Screen-Free Holiday Fun', text: 'Give kids a creative break from tablets and screens.' },
  { Icon: Heart, title: 'Special Family Moments', text: 'Color, laugh, and create festive memories together.' },
  { Icon: Printer, title: 'Print Whenever You Want', text: 'Download your pages and print them whenever the holiday mood strikes.' },
  { Icon: Palette, title: 'More Christmas Creativity', text: 'Discover delightful seasonal activities with plenty of variety.' },
];
const faqs = [
  ['Is this a physical product?', 'No. This is a digital printable collection. Nothing will be shipped. You receive PDF files to print at home.'],
  ['What exactly is included?', 'You’ll receive 100 Christmas coloring pages plus 20 printable Christmas cards as a free bonus — 120 festive printables in total. The 20 cards are additional to the main 100-page collection.'],
  ['Do I need special equipment?', 'You’ll need a device to access the files and a printer to print the pages. Bring your favorite crayons or colored pencils, too! Paper, ink, and coloring supplies are not included.'],
  ['Can I print the pages at home?', 'Yes! The collection is designed for convenient home printing, with A4 and US Letter PDF formats. Choose the size that matches your printer paper.'],
  ['How will I receive my purchase?', 'After your payment is confirmed, follow the delivery instructions provided by Kiwify to access your digital files and free bonus cards.'],
  ['Are the 20 Christmas cards really free?', 'Yes! All 20 printable Christmas cards are included at no additional charge with your purchase of the 100 Christmas Coloring Pages. You don’t need to purchase the cards separately.'],
  ['What ages is the collection designed for?', 'The main coloring collection is designed for kids ages 4–8. A grown-up should supervise any activities that involve scissors.'],
  ['What payment methods and refund terms apply?', 'The available payment methods and final currency are shown in the official Kiwify checkout. Review the seller’s terms and refund policy there before purchasing.'],
];
function App() {
  const [consent, setConsent] = useState(() => { try { return localStorage.getItem('christmas-marketing') || ''; } catch { return ''; } });
  const [footerVisible, setFooterVisible] = useState(false);
  const footer = useRef<HTMLElement>(null);
  useEffect(() => {
    if (consent === 'yes') enablePixel();
    else window.fbq?.('consent', 'revoke');
  }, [consent]);
  useEffect(() => {
    if (!footer.current || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting), { rootMargin: '0px 0px 100px 0px' });
    observer.observe(footer.current);
    return () => observer.disconnect();
  }, []);
  function chooseConsent(value: string) {
    setConsent(value);
    try { localStorage.setItem('christmas-marketing', value); } catch { /* Marketing remains optional. */ }
  }
  const consentOpen = Boolean(config.pixel && !consent);
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <div id="top" className="announcement"><Sparkles size={12} aria-hidden="true" /><span>A little less screen time. A little more Christmas.</span><Sparkles size={12} aria-hidden="true" /></div>
    <header className="site-header">
      <Brand />
      <nav aria-label="Main navigation"><a href="#inside">What’s inside</a><a href="#bonus">Your free bonus</a><a href="#faq">FAQs</a></nav>
      <a href="#offer" className="header-link">Get the bundle <ArrowRight size={16} aria-hidden="true" /></a>
    </header>
    <main id="main">
      <section className="hero section" aria-labelledby="hero-title">
        <div className="hero-intro">
          <div className="eyebrow"><span /> A LITTLE CHRISTMAS MAGIC, READY TO PRINT</div>
          <h1 id="hero-title">100 Christmas Coloring Pages for Festive, <em>Screen-Free Fun!</em></h1>
          <p className="hero-lead">Keep little hands busy and imaginations glowing this Christmas with 100 adorable printable coloring pages — <strong>PLUS 20 FREE Christmas Cards!</strong></p>
        </div>
        <ProductVisual />
        <div className="hero-purchase">
          <OfferSummary />
          <div className="hero-price"><strong>{product.formattedPrice}</strong><span>One-time purchase<br /><b>Bonus included. No extra charge.</b></span></div>
          <PurchaseCTA />
          <p className="delivery-note">Digital download · Print at home · Bonus included</p>
        </div>
      </section>
      <div className="reassurance" aria-label="Product details">
        <span><Download size={18} aria-hidden="true" /> Digital PDF collection</span><span><Printer size={18} aria-hidden="true" /> A4 + US Letter</span><span><Gift size={18} aria-hidden="true" /> 20 free bonus cards</span><span><MonitorOff size={18} aria-hidden="true" /> Screen-free fun</span>
      </div>
      <ProductShowcase />
      <VslSection />
      <section id="bonus" className="bonus-section" aria-labelledby="bonus-title">
        <div className="section bonus-layout">
          <div className="bonus-art" aria-label="Illustrative packaging for the included twenty Christmas cards">
            <div className="ribbon-horizontal" /><div className="ribbon-vertical" />
            <div className="card-mockup card-mockup--back"><span>made with a little love</span><TreePine size={75} strokeWidth={.9} aria-hidden="true" /></div>
            <div className="card-mockup card-mockup--front"><span>THE FREE BONUS</span><Gift size={44} strokeWidth={1.1} aria-hidden="true" /><strong>Christmas<br /><em>Cards</em></strong><b>20 PRINTABLE CARDS</b><small>COLOR · PERSONALIZE · SHARE</small></div>
            <div className="bonus-art-tag">A little gift, from us to you.</div>
            <p className="illustration-note">Illustrative packaging</p>
          </div>
          <div className="bonus-copy">
            <div className="eyebrow"><Gift size={15} aria-hidden="true" /> FREE BONUS INCLUDED</div>
            <h2 id="bonus-title">A Little Extra Christmas Magic — <em>On Us!</em></h2>
            <h3>Get 20 Printable Christmas Cards Absolutely FREE!</h3>
            <p>When you grab your 100 Christmas Coloring Pages, you’ll also receive 20 beautiful printable Christmas cards at no extra cost!</p>
            <p>Color them, personalize them, and share a little Christmas joy with friends and family.</p>
            <div className="bundle-equation"><div><strong>100</strong><span>coloring pages</span></div><b>+</b><div><strong>20</strong><span>FREE cards</span></div><b>=</b><div><strong>120</strong><span>festive printables</span></div></div>
            <PurchaseCTA>GET MY BUNDLE + FREE BONUS 🎁</PurchaseCTA>
          </div>
        </div>
      </section>
      <section className="section benefits-section" aria-labelledby="benefits-title">
        <div className="section-heading"><div className="eyebrow">THE LITTLE MOMENTS ARE THE BIG ONES</div><h2 id="benefits-title">Less Screen Time.<br /><em>More Christmas Memories.</em></h2><p>A cozy afternoon. A few crayons. A little time together.</p></div>
        <div className="benefit-grid">{benefits.map(({ Icon, title, text }) => <article key={title}><span className="benefit-icon"><Icon size={26} strokeWidth={1.4} aria-hidden="true" /></span><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>
      <section id="how" className="how-section" aria-labelledby="how-title">
        <div className="section">
          <div className="section-heading"><div className="eyebrow">FROM PURCHASE TO CHRISTMAS CREATIVITY</div><h2 id="how-title">Christmas Fun Is Just<br /><em>3 Easy Steps Away!</em></h2></div>
          <ol className="steps">{[
            { Icon: ShieldCheck, title: 'Get Your Bundle', text: 'Complete your secure purchase through Kiwify.' },
            { Icon: Download, title: 'Download Your Files', text: 'After payment confirmation, follow your Kiwify access instructions to get your Christmas printables and free bonus cards.' },
            { Icon: Palette, title: 'Print, Color & Enjoy!', text: 'Choose your favorite pages, bring out the crayons, and let the festive fun begin!' },
          ].map(({ Icon, title, text }, i) => <li key={title}><span className="step-top"><Icon size={28} strokeWidth={1.3} aria-hidden="true" /><b>0{i + 1}</b></span><h3>{title}</h3><p>{text}</p></li>)}</ol>
          <p className="how-footnote">A digital collection, made for real-life creativity. No physical items are shipped.</p>
        </div>
      </section>
      <section id="offer" className="section offer-section" aria-labelledby="offer-title">
        <div className="offer-story"><div className="eyebrow">ONE BUNDLE. SO MANY MERRY MOMENTS.</div><h2 id="offer-title">Your Complete<br /><em>Christmas Coloring Bundle</em></h2><p>Make Christmas more colorful with 100 delightful coloring pages, plus 20 printable Christmas cards absolutely FREE with your purchase!</p><ProductVisual small /></div>
        <div className="offer-card"><div className="offer-card-top"><TreePine size={25} strokeWidth={1.3} aria-hidden="true" /><span>LET’S MAKE CHRISTMAS COLORFUL</span></div><h3>100 Christmas Coloring Pages<br /><em>+ 20 FREE Christmas Cards</em></h3><ul>{['100 Christmas Coloring Pages', '20 FREE Printable Christmas Cards', '120 Festive Printables in Total', 'Digital Download · A4 + US Letter PDFs', 'Print at Home'].map(item => <li key={item}><Check size={18} aria-hidden="true" /><span>{item}</span></li>)}</ul><div className="offer-price"><span>Your complete bundle</span><strong>{product.formattedPrice}</strong><span>USD · One-time purchase · Free bonus included</span></div><PurchaseCTA>YES! SEND ME MY CHRISTMAS BUNDLE!</PurchaseCTA><div className="offer-fine"><ShieldCheck size={16} aria-hidden="true" /><p>Payment and digital delivery through Kiwify. Available payment methods and final currency are shown at checkout.</p></div></div>
      </section>
      <section id="faq" className="section faq-section" aria-labelledby="faq-title"><div className="section-heading"><div className="eyebrow">A FEW HELPFUL DETAILS</div><h2 id="faq-title">Before the crayons <em>come out.</em></h2></div><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={18} aria-hidden="true" /></summary><p>{answer}</p></details>)}</div></section>
      <section className="final-section" aria-labelledby="final-title"><div className="final-sprig" aria-hidden="true"><TreePine size={100} strokeWidth={.7} /></div><div className="section final-layout"><div><div className="eyebrow">PRINT A LITTLE JOY THIS CHRISTMAS</div><h2 id="final-title">Make This Christmas<br />a Little <em>More Colorful!</em></h2><p>100 delightful Christmas coloring pages, 20 FREE printable Christmas cards, and plenty of creative holiday fun — all in one festive bundle!</p><PurchaseCTA>GET MY CHRISTMAS BUNDLE + FREE BONUS</PurchaseCTA><span className="final-price">{product.formattedPrice} · 120 printables · One-time purchase</span></div><div className="final-bundle"><Gift size={35} strokeWidth={1.1} aria-hidden="true" /><strong>100 <span>+ 20 FREE</span></strong><p>Christmas Coloring Pages & Bonus Cards</p><span>THE CHRISTMAS KIDS COLORING BUNDLE</span></div></div></section>
    </main>
    <footer ref={footer} className="site-footer"><div className="footer-top"><Brand /><p>A little creativity. A little togetherness.<br />A more colorful Christmas.</p></div><div className="footer-bottom"><div className="footer-links">{config.contact && <a href={`mailto:${config.contact}`}><Mail size={13} aria-hidden="true" />Contact</a>}{[['Privacy Policy', config.privacy], ['Terms of Service', config.terms], ['Refund Policy', config.refund]].map(([label, url]) => url && <a href={url} key={label}>{label}</a>)}<a href="#digital">Digital product information</a>{config.pixel && <button type="button" onClick={() => chooseConsent('')}>Cookie preferences</button>}</div><p id="digital">Digital product only. No physical items are shipped. Payments and file delivery are handled by Kiwify.</p>{(!config.contact || !config.privacy || !config.terms || !config.refund) && <p id="policy-note">Seller contact, license, privacy, and refund details must be provided before checkout opens.</p>}<span className="copyright">© {new Date().getFullYear()} Little Christmas · Christmas Kids Coloring Bundle</span></div></footer>
    <aside className={`mobile-purchase ${footerVisible || consentOpen ? 'mobile-purchase--hidden' : ''}`} aria-label="Christmas bundle quick purchase" inert={footerVisible || consentOpen ? true : undefined}><div><strong>100 Pages + 20 FREE Cards</strong><span>{product.formattedPrice} · {config.checkout ? 'Bonus included' : 'Checkout coming soon'}</span></div><PurchaseCTA compact>GET MY BUNDLE 🎁</PurchaseCTA></aside>
    {consentOpen && <aside className="consent" aria-label="Marketing cookie preferences"><div><strong>Your cookie preferences</strong><p>Allow Meta marketing cookies to help us understand visits? Optional tracking stays off until you agree.</p></div><div className="consent-actions"><button type="button" onClick={() => chooseConsent('no')}>Decline</button><button type="button" onClick={() => chooseConsent('yes')}>Accept</button></div></aside>}
  </>;
}
createRoot(document.getElementById('root')!).render(<React.StrictMode><App /></React.StrictMode>);

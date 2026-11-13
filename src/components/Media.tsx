import {useEffect, useRef, useState} from 'react';
import {ArrowRight, Gift, Heart, House, Image as ImageIcon, Snowflake, Sparkles, TreePine, X, ZoomIn} from 'lucide-react';
import {comparison, config, previews} from '../config';
import './media.css';

type ThemeItem = {
  category: string;
  title: string;
  description: string;
  Icon?: typeof Gift;
  image?: string;
  alt?: string;
};

const themes: ThemeItem[] = [
  {
    category: 'Santa Claus & Elves',
    title: 'Santa & His Helpers',
    description: 'A little North Pole cheer.',
    image: '/images/preview-santa.webp',
    alt: 'Santa Claus printable Christmas coloring page with sack of gifts',
  },
  {
    category: 'Reindeer & Christmas Animals',
    title: 'Festive Animal Friends',
    description: 'Reindeer and Christmas companions.',
    image: '/images/preview-tree.webp',
    alt: 'Decorated Christmas tree printable coloring page with presents',
  },
  {
    category: 'Christmas Trees & Ornaments',
    title: 'Trees & Ornaments',
    description: 'Decorate the season in your own colors.',
    image: '/images/preview-reindeer.webp',
    alt: 'Adorable Christmas reindeer with scarf and smiling snowman printable coloring page',
  },
  {category: 'Snowmen & Winter Scenes', title: 'Winter Wonderland', description: 'Snowy days, cozy creative moments.', Icon: Snowflake},
  {category: 'Gifts & Gingerbread', title: 'Gifts & Gingerbread', description: 'Sweet little holiday favorites.', Icon: House},
  {category: 'Christmas Cut-Out Designs', title: 'Holiday Decorations', description: 'The little details that make it Christmas.', Icon: Sparkles},
];

export function VslSection() {
  const viewport = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    if (!config.video) return;
    if (!('IntersectionObserver' in window)) {setReady(true); return;}
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {setReady(true); observer.disconnect();}
    }, {rootMargin: '250px'});
    if (viewport.current) observer.observe(viewport.current);
    return () => observer.disconnect();
  }, []);

  return <section id="video" className="media-section section" aria-labelledby="vsl-heading">
    <div className="section-heading media-heading">
      <span className="eyebrow">A LITTLE INSPIRATION</span>
      <h2 id="vsl-heading">See How Easy It Is to Make Christmas More Magical!</h2>
      <p>Discover a fun, screen-free Christmas activity your family can enjoy together.</p>
    </div>
    <div ref={viewport} className="media-video-wrap">
      {config.video && ready ? <video
        className="media-video"
        controls
        playsInline
        crossOrigin={config.captions ? 'anonymous' : undefined}
        preload="metadata"
        poster="/images/christmas-workshop.webp"
        aria-label="Christmas coloring bundle video"
        aria-describedby="vsl-note"
        onError={() => setFailed(true)}
      >
        <source src={config.video}/>
        {config.captions && <track kind="captions" src={config.captions} srcLang="en" label="English" default/>}
        Your browser does not support this video. <a href={config.video}>Open the video.</a>
      </video> : <div className="media-poster">
        <img src="/images/christmas-workshop.webp" alt="Illustrative Christmas craft table with paper, crayons, and festive decorations" width="1400" height="933" srcSet="/images/christmas-workshop-420.webp 420w, /images/christmas-workshop-700.webp 700w, /images/christmas-workshop.webp 1400w" sizes="(max-width: 767px) calc(100vw - 44px), 988px" loading="lazy" decoding="async"/>
        {!config.video && <div className="media-poster-caption">
          <span className="media-status">VIDEO PREVIEW COMING SOON</span>
          <p>A little color.<br/><em>A lot of Christmas joy.</em></p>
        </div>}
      </div>}
    </div>
    <p className="media-note" id="vsl-note">
      {failed ? <>The video could not be loaded. <a href={config.video!}>Open the video directly <ArrowRight size={12}/></a></> : config.video ? 'Use the player controls to watch. Sound plays only when you choose.' : 'Illustrative scene. The product video will be available here once it is published.'}
    </p>
  </section>;
}

export function ProductShowcase() {
  const [filter, setFilter] = useState('All');
  const [zoom, setZoom] = useState<number|null>(null);
  const [slide, setSlide] = useState(50);
  const dialog = useRef<HTMLDialogElement>(null);
  const returnFocus = useRef<HTMLElement|null>(null);
  const gallery = previews.filter(preview => filter === 'All' || preview.category === filter);
  const categories = Array.from(new Set(previews.map(preview => preview.category)));

  useEffect(() => {
    if (zoom !== null) dialog.current?.showModal();
    else if (dialog.current?.open) {dialog.current.close(); returnFocus.current?.focus();}
  }, [zoom]);

  function openPreview(index: number) {
    returnFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setZoom(index);
  }

  return <section id="inside" className="showcase-section" aria-labelledby="showcase-heading">
    <div className="section">
      <div className="section-heading showcase-heading">
        <span className="eyebrow">SO MANY WAYS TO MAKE IT MERRY</span>
        <h2 id="showcase-heading">Take a Peek Inside Your Christmas Coloring Bundle!</h2>
        <p>From cheerful Santas and playful reindeer to magical winter scenes, there's a festive surprise waiting on every page.</p>
      </div>
      {previews.length > 0 ? <>
        <div className="showcase-filters" aria-label="Filter product previews">
          {['All', ...categories].map(category => <button type="button" key={category} aria-pressed={category === filter} onClick={() => setFilter(category)}>{category === 'All' ? 'All themes' : themes.find(theme => theme.category === category)?.title || category}</button>)}
        </div>
        <div className="showcase-gallery" aria-live="polite">
          {gallery.map(preview => <button type="button" className="showcase-preview" key={preview.src} onClick={() => openPreview(previews.indexOf(preview))} aria-label={`Enlarge preview: ${preview.alt}`}>
            <img src={preview.src} alt={preview.alt} width="400" height="520" loading="lazy" decoding="async"/>
            <span><ZoomIn size={15}/> Take a closer look</span>
          </button>)}
        </div>
        <p className="showcase-swipe">Swipe to explore the collection <ArrowRight size={14}/></p>
      </> : <>
        <div className="showcase-themes">
          {themes.map((theme, index) => {
            if (theme.image) {
              return (
                <article className="showcase-theme showcase-theme--image" key={theme.category}>
                  <div className="showcase-theme-image-wrap">
                    <img
                      src={theme.image}
                      alt={theme.alt || 'Santa Claus printable coloring page'}
                      width="768"
                      height="1024"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </article>
              );
            }
            const { title, description, Icon } = theme;
            return (
              <article className="showcase-theme" key={title}>
                <div className="showcase-theme-art" aria-hidden="true">
                  <span className="showcase-theme-number">0{index + 1}</span>
                  <span className="showcase-art-dot showcase-art-dot-one"/>
                  {Icon && <Icon strokeWidth={1.1}/>}
                  <Sparkles className="showcase-art-sparkle" strokeWidth={1}/>
                  <span className="showcase-art-dot showcase-art-dot-two"/>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            );
          })}
        </div>
        <p className="showcase-disclosure"><ImageIcon size={14}/> Includes authentic printable coloring pages like Santa above, plus 99 more festive designs.</p>
      </>}
      {comparison && <div className="showcase-comparison">
        <div>
          <span className="eyebrow">LET THEIR IMAGINATION LEAD</span>
          <h3>A little color changes everything.</h3>
          <p>Move the slider to see an illustrative colored version of the same design.</p>
        </div>
        <div>
          <div className="showcase-compare-frame">
            <img src={comparison.after} alt="Illustrative colored version of the Christmas design" loading="lazy" width="400" height="520"/>
            <img className="showcase-before" style={{clipPath:`inset(0 ${100 - slide}% 0 0)`}} src={comparison.before} alt="Original black-and-white Christmas design" loading="lazy" width="400" height="520"/>
          </div>
          <label className="showcase-slider">Before / after<input type="range" min="0" max="100" value={slide} onChange={event => setSlide(Number(event.target.value))}/></label>
        </div>
      </div>}
      <dialog className="showcase-dialog" ref={dialog} aria-labelledby="preview-title" onCancel={() => setZoom(null)} onClose={() => {setZoom(null); returnFocus.current?.focus();}} onClick={event => {if (event.target === event.currentTarget) setZoom(null);}}>
        <button className="showcase-close" type="button" aria-label="Close product preview" onClick={() => setZoom(null)}><X size={22}/></button>
        {zoom !== null && previews[zoom] && <>
          <h3 id="preview-title">A closer look inside</h3>
          <img src={previews[zoom].src} alt={previews[zoom].alt}/>
          <p>{previews[zoom].alt}</p>
        </>}
      </dialog>
    </div>
  </section>;
}

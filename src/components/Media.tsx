import {useEffect, useRef, useState, type CSSProperties} from 'react';
import {ArrowRight, Gift, Image as ImageIcon, Sparkles, Volume2, X, ZoomIn} from 'lucide-react';
import {comparison, config, previews} from '../config';
import {Snow} from './Snow';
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
  {
    category: 'Christmas Sweets & Treats',
    title: 'Sweets & Treats',
    description: 'Gingerbread friends, candy canes and lollipops.',
    image: '/images/preview-sweets.webp',
    alt: 'Gingerbread cookies, candy canes and lollipops printable Christmas coloring page',
  },
];

export function VslSection() {
  const viewport = useRef<HTMLDivElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const [preload, setPreload] = useState<'metadata' | 'auto'>('metadata');
  const [failed, setFailed] = useState(false);
  const [ratio, setRatio] = useState<number|null>(config.videoRatio);
  const [muted, setMuted] = useState(true);
  const [frameReady, setFrameReady] = useState(false);
  const portrait = ratio !== null && ratio < 1;

  // Buffer well before the visitor arrives, then autoplay (muted) only while the video is on screen.
  useEffect(() => {
    const wrap = viewport.current;
    if (!config.video || !wrap) return;
    if (!('IntersectionObserver' in window)) {setPreload('auto'); return;}
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      || (navigator as Navigator & {connection?: {saveData?: boolean}}).connection?.saveData;
    const warm = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {setPreload('auto'); warm.disconnect();}
    }, {rootMargin: '1200px 0px'});
    const play = new IntersectionObserver(([entry]) => {
      const video = player.current;
      if (!video) return;
      if (entry.isIntersecting && !calm && video.muted) video.play().catch(() => {});
      else if (!entry.isIntersecting) video.pause();
    }, {threshold: 0.35});
    warm.observe(wrap);
    play.observe(wrap);
    return () => {warm.disconnect(); play.disconnect();};
  }, []);

  function enableSound() {
    const video = player.current;
    if (!video) return;
    video.muted = false;
    video.currentTime = 0;
    setMuted(false);
    video.play().catch(() => {});
  }

  return <div className="media-band">
    <Snow/>
    <section id="video" className="media-section section" aria-labelledby="vsl-heading">
    <div className="section-heading media-heading">
      <span className="eyebrow">A LITTLE INSPIRATION</span>
      <h2 id="vsl-heading">See How Easy It Is to Make Christmas More Magical!</h2>
      <p>Discover a fun, screen-free Christmas activity your family can enjoy together.</p>
    </div>
    <div ref={viewport} className={`media-video-wrap${portrait ? ' media-video-wrap--portrait' : ''}${frameReady ? ' is-ready' : ''}`} style={ratio ? {aspectRatio: String(ratio), '--media-ratio': ratio} as CSSProperties : undefined}>
      {config.video ? <>
        <video
          ref={player}
          className="media-video"
          controls={!muted}
          muted={muted}
          loop={muted}
          playsInline
          crossOrigin={config.captions ? 'anonymous' : undefined}
          preload={preload}
          poster={portrait ? undefined : '/images/christmas-workshop.webp'}
          onLoadedMetadata={event => {const {videoWidth, videoHeight} = event.currentTarget; if (videoWidth && videoHeight) setRatio(videoWidth / videoHeight);}}
          onLoadedData={() => setFrameReady(true)}
          aria-label="Christmas coloring bundle video"
          aria-describedby="vsl-note"
          onError={() => setFailed(true)}
        >
          <source src={`${config.video}#t=0.001`} type={config.videoRatio ? 'video/mp4' : undefined}/>
          {config.captions && <track kind="captions" src={config.captions} srcLang="en" label="English" default/>}
          Your browser does not support this video. <a href={config.video}>Open the video.</a>
        </video>
        {!frameReady && !failed && <div className="media-loading" aria-hidden="true"><span/></div>}
        {muted && !failed && <button type="button" className="media-sound" onClick={enableSound}>
          <Volume2 size={18} aria-hidden="true"/> Tap to play with sound
        </button>}
      </> : <div className="media-poster">
        <img src="/images/christmas-workshop.webp" alt="Illustrative Christmas craft table with paper, crayons, and festive decorations" width="1400" height="933" srcSet="/images/christmas-workshop-420.webp 420w, /images/christmas-workshop-700.webp 700w, /images/christmas-workshop.webp 1400w" sizes="(max-width: 767px) calc(100vw - 44px), 988px" loading="lazy" decoding="async"/>
        {!config.video && <div className="media-poster-caption">
          <span className="media-status">VIDEO PREVIEW COMING SOON</span>
          <p>A little color.<br/><em>A lot of Christmas joy.</em></p>
        </div>}
      </div>}
    </div>
    <p className="media-note" id="vsl-note">
      {failed ? <>The video could not be loaded. <a href={config.video!}>Open the video directly <ArrowRight size={12}/></a></> : config.video ? (muted ? 'The video plays silently. Tap the button to watch it with sound.' : 'Use the player controls to pause, replay or go full screen.') : 'Illustrative scene. The product video will be available here once it is published.'}
    </p>
    </section>
  </div>;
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
        <span className="eyebrow eyebrow--highlight"><Sparkles size={16} aria-hidden="true"/> SO MANY WAYS TO MAKE IT MERRY <Sparkles size={16} aria-hidden="true"/></span>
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
        <p className="showcase-disclosure"><ImageIcon size={14}/> Real printable pages from the collection: 100 festive coloring sheets ready to print at home.</p>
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

import {useEffect, useRef, useState} from 'react';
import './snow.css';

// Decorative layered snowfall. Fills its positioned parent and only animates while on screen.
export function Snow() {
  const field = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!field.current || !('IntersectionObserver' in window)) {setVisible(true); return;}
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(field.current);
    return () => observer.disconnect();
  }, []);

  return <div ref={field} className={`snow-field${visible ? ' is-visible' : ''}`} aria-hidden="true">
    <div className="snow snow--far"/>
    <div className="snow snow--mid"/>
    <div className="snow snow--near"/>
  </div>;
}

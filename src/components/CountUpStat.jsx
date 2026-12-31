import { useEffect, useRef, useState } from 'react';

export default function CountUpStat({ value, suffix = '%', label, variant = 'gold' }) {
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || value === 0 || typeof IntersectionObserver === 'undefined') {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !startedRef.current) {
          startedRef.current = true;
          const duration = 900;
          const start = performance.now();
          const tick = (now) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay(Math.round(eased * value));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  const isSilver = variant === 'silver';

  return (
    <div ref={ref} className="text-center">
      <div
        className={`font-serif text-5xl font-medium tracking-tight sm:text-6xl ${
          isSilver ? 'text-silver-gradient' : 'text-gold-gradient'
        }`}
      >
        {display}
        <span className="text-4xl sm:text-5xl">{suffix}</span>
      </div>
      <div
        className={`mt-2 text-xs font-medium uppercase tracking-[0.2em] ${
          isSilver ? 'text-[#A8BBD1]' : 'text-[#DCE3DE]/75'
        }`}
      >
        {label}
      </div>
    </div>
  );
}

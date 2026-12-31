import { useEffect, useState } from 'react';
import { BRAND } from '../data/siteData';

export default function OpeningCurtain({ onFinish }) {
  const [phase, setPhase] = useState('hold'); // 'hold' | 'open' | 'done'

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setPhase('done');
      onFinish?.();
      return;
    }

    const t1 = setTimeout(() => setPhase('open'), 750);
    const t2 = setTimeout(() => {
      setPhase('done');
      onFinish?.();
    }, 1720);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onFinish]);

  if (phase === 'done') return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex overflow-hidden pointer-events-auto"
      role="presentation"
      aria-hidden="true"
    >
      {/* Left emerald velvet door */}
      <div
        className={`relative h-full w-1/2 bg-[#0F2D21] bg-emerald-velvet-radial border-r border-[#D8A636]/30 ${
          phase === 'open' ? 'animate-curtain-left' : ''
        }`}
      >
        <div className="deco-grid-gold absolute inset-0 opacity-60" />
      </div>

      {/* Right emerald velvet door */}
      <div
        className={`relative h-full w-1/2 bg-[#0F2D21] bg-emerald-velvet-radial border-l border-[#D8A636]/30 ${
          phase === 'open' ? 'animate-curtain-right' : ''
        }`}
      >
        <div className="deco-grid-gold absolute inset-0 opacity-60" />
      </div>

      {/* Center Emblem */}
      <div
        className={`absolute inset-0 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-300 ${
          phase === 'open' ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="animate-curtain-emblem flex flex-col items-center">
          <p className="eyebrow text-[#E4B94F]">Panchkula · Est. in Trust &amp; Craft</p>
          <img
            src={BRAND.logo}
            alt="Shubhraj Jewels"
            className="mt-5 h-32 w-auto object-contain sm:h-40"
          />
          <div className="animate-curtain-line mt-6 h-[1px] w-48 origin-center bg-gradient-to-r from-transparent via-[#D8A636] to-transparent" />
          <p className="mt-4 font-serif text-lg italic text-[#F2CE6B]/90">
            Where Light Meets Brilliance in Gold
          </p>
        </div>
      </div>
    </div>
  );
}

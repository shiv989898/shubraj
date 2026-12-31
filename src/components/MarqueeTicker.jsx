import { useState } from 'react';
import { Pause, Play } from 'lucide-react';

export default function MarqueeTicker({ items, variant = 'gold', separator = '◆' }) {
  const [paused, setPaused] = useState(false);

  const isSilver = variant === 'silver';
  const bgClass = isSilver
    ? 'bg-[#07111F] text-[#DCE5F0] border-y border-[#CBD5E1]/20'
    : 'bg-[#123325] text-[#EAD8A4] border-y border-[#D8A636]/25';
  const sepClass = isSilver ? 'text-[#9FB2C9]' : 'text-[#D8A636]';

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className={`relative overflow-hidden ${bgClass}`} aria-label="Brand highlights">
      <div className="marquee-wrapper flex items-center py-2.5 pr-12">
        <div className="marquee-track" data-running={paused ? 'false' : 'true'}>
          {repeated.map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="flex shrink-0 items-center whitespace-nowrap text-[11px] font-medium tracking-[0.26em] uppercase"
            >
              <span className="px-6">{item}</span>
              <span className={`text-[9px] ${sepClass}`} aria-hidden="true">
                {separator}
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Fade mask so scrolling marquee text never collides with pause button */}
      <div
        className={`pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l ${
          isSilver ? 'from-[#07111F] via-[#07111F]/90' : 'from-[#123325] via-[#123325]/90'
        } to-transparent`}
        aria-hidden="true"
      />
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? 'Play marquee' : 'Pause marquee'}
        className={`absolute right-2.5 top-1/2 -translate-y-1/2 flex h-7 w-7 items-center justify-center rounded-full border backdrop-blur-sm transition ${
          isSilver
            ? 'border-white/20 bg-[#0A1628]/90 text-white/80 hover:border-[#CBD5E1]'
            : 'border-[#D8A636]/30 bg-[#0F2D21]/90 text-[#F2CE6B] hover:border-[#D8A636]'
        }`}
      >
        {paused ? <Play className="h-3 w-3" /> : <Pause className="h-3 w-3" />}
      </button>
    </div>
  );
}

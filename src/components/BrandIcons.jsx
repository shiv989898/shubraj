import {
  Diamond,
  SealCheck,
  PenNib,
  Sparkle,
  ArrowsClockwise,
  MoonStars,
  Gift,
  WhatsappLogo,
} from '@phosphor-icons/react';

// Designer Phosphor Duotone icons — crisp, consistent, luxury-balanced geometry
export function FacetDiamondIcon({ className = 'h-6 w-6' }) {
  return <Diamond weight="duotone" className={className} aria-hidden="true" />;
}

export function HallmarkSealIcon({ className = 'h-6 w-6' }) {
  return <SealCheck weight="duotone" className={className} aria-hidden="true" />;
}

export function KarigarNibIcon({ className = 'h-6 w-6' }) {
  return <PenNib weight="duotone" className={className} aria-hidden="true" />;
}

export function StarGlintIcon({ className = 'h-5 w-5' }) {
  return <Sparkle weight="duotone" className={className} aria-hidden="true" />;
}

export function ExchangeCycleIcon({ className = 'h-6 w-6' }) {
  return <ArrowsClockwise weight="duotone" className={className} aria-hidden="true" />;
}

export function SilverCrescentIcon({ className = 'h-6 w-6' }) {
  return <MoonStars weight="duotone" className={className} aria-hidden="true" />;
}

export function GiftCoffretIcon({ className = 'h-6 w-6' }) {
  return <Gift weight="duotone" className={className} aria-hidden="true" />;
}

export function WhatsAppMark({ className = 'h-4 w-4' }) {
  return <WhatsappLogo weight="fill" className={className} aria-hidden="true" />;
}

export function AtelierDivider({ color = 'gold', className = '' }) {
  const line = color === 'silver' ? 'bg-[#CBD5E1]/40' : 'bg-[#D8A636]/50';
  const diamond = color === 'silver' ? 'text-[#CBD5E1]' : 'text-[#D8A636]';
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className={`h-px w-8 ${line}`} />
      <Diamond weight="fill" className={`h-2.5 w-2.5 ${diamond}`} />
      <span className={`h-px w-8 ${line}`} />
    </div>
  );
}

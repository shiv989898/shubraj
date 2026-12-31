import { Heart, Eye } from 'lucide-react';
import { WhatsAppMark } from './BrandIcons';
import { makeWhatsAppUrl } from '../data/siteData';

export default function ProductCard({
  product,
  isSaved,
  onToggleSave,
  onQuickView,
  variant = 'gold', // 'gold' | 'cream' | 'silver'
}) {
  const isSilver = variant === 'silver';
  const isCream = variant === 'cream';
  const waMessage = `Hello ${product.brand}! I am interested in "${product.name}" (${product.meta}). Could you please share availability and pricing details?`;

  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-sm border transition-all duration-500 hover:-translate-y-1 ${
        isSilver
          ? 'border-[#CBD5E1]/18 bg-[#0C1C30]/75 hover:border-[#CBD5E1]/55 hover:shadow-[0_24px_50px_-24px_rgba(0,0,0,0.75)]'
          : isCream
          ? 'border-[#D8A636]/25 bg-white shadow-[0_10px_30px_-22px_rgba(15,45,33,0.22)] hover:border-[#D8A636]/70 hover:shadow-[0_24px_50px_-22px_rgba(15,45,33,0.28)]'
          : 'border-[#D8A636]/22 bg-[#183F30]/80 hover:border-[#D8A636]/65 hover:shadow-[0_24px_50px_-24px_rgba(0,0,0,0.75)]'
      }`}
    >
      {/* Image */}
      <div
        className={`relative aspect-[4/5] w-full overflow-hidden ${
          isCream ? 'gold-photo-sheen bg-[#F0EBE0]' : isSilver ? 'bg-black/30' : 'gold-photo-sheen bg-black/30'
        }`}
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108 ${
            isSilver ? '' : 'img-gold-grade'
          }`}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src =
              'https://shubhrajjewels.com/wp-content/uploads/2026/07/choker-e1783188205531.jpg';
          }}
        />
        <div
          className={`pointer-events-none absolute inset-0 bg-gradient-to-t via-transparent to-transparent ${
            isSilver
              ? 'from-[#07111F]/75'
              : isCream
              ? 'from-[#0F2D21]/45 opacity-0 transition-opacity duration-300 group-hover:opacity-100'
              : 'from-[#0F2D21]/80'
          }`}
        />

        {/* Badge */}
        <span
          className={`absolute left-3 top-3 rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] backdrop-blur-md ${
            isSilver
              ? 'border-[#CBD5E1]/30 bg-[#07111F]/80 text-[#E6EDF5]'
              : 'border-[#D8A636]/35 bg-[#0F2D21]/85 text-[#F2CE6B]'
          }`}
        >
          {product.badge}
        </span>

        {/* Shortlist Toggle */}
        <button
          type="button"
          onClick={() => onToggleSave(product)}
          aria-label={
            isSaved
              ? `Remove ${product.name} from shortlist`
              : `Save ${product.name} to shortlist`
          }
          aria-pressed={isSaved}
          className={`absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-md transition duration-300 ${
            isSaved
              ? isSilver
                ? 'border-[#CBD5E1] bg-[#CBD5E1] text-[#07111F]'
                : 'border-[#D8A636] bg-[#D8A636] text-[#0F2D21]'
              : isCream
              ? 'border-[#0F2D21]/15 bg-white/90 text-[#0F2D21] hover:bg-white'
              : 'border-white/25 bg-black/35 text-white hover:border-white'
          }`}
        >
          <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>

        {/* Quick View Slide-Up Trigger */}
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className={`absolute inset-x-3 bottom-3 flex translate-y-3 items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 focus:translate-y-0 focus:opacity-100 ${
            isSilver
              ? 'bg-[#E6EDF5]/95 text-[#07111F]'
              : isCream
              ? 'bg-[#0F2D21]/92 text-[#F4F1EA]'
              : 'bg-[#F2CE6B]/95 text-[#0F2D21]'
          }`}
        >
          <Eye className="h-3.5 w-3.5" />
          Quick View
        </button>
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <p
          className={`text-[10px] font-semibold uppercase tracking-[0.2em] ${
            isSilver
              ? 'text-[#9FB2C9]'
              : isCream
              ? 'text-[#9E731A]'
              : 'text-[#E4B94F]'
          }`}
        >
          {product.meta}
        </p>
        <h3
          className={`mt-1.5 font-serif text-2xl font-medium leading-snug ${
            isCream ? 'text-[#0F2D21]' : 'text-white'
          }`}
        >
          <button
            type="button"
            onClick={() => onQuickView(product)}
            className="text-left transition hover:opacity-75"
          >
            {product.name}
          </button>
        </h3>
        <p
          className={`mt-2 line-clamp-2 flex-1 text-sm leading-relaxed ${
            isCream ? 'text-[#5A625C]' : 'text-white/65'
          }`}
        >
          {product.description}
        </p>

        <div
          className={`mt-5 flex items-center gap-2 border-t pt-4 ${
            isCream ? 'border-[#0F2D21]/10' : 'border-white/10'
          }`}
        >
          <a
            href={makeWhatsAppUrl(waMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex flex-1 items-center justify-center gap-2 rounded-sm px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] transition ${
              isSilver
                ? 'bg-[#CBD5E1] text-[#07111F] hover:bg-white'
                : isCream
                ? 'bg-[#0F2D21] text-[#F4F1EA] hover:bg-[#1E4A38]'
                : 'bg-[#D8A636] text-[#0F2D21] hover:bg-[#F2CE6B]'
            }`}
          >
            <WhatsAppMark className="h-3.5 w-3.5" />
            Enquire Now
          </a>
          <button
            type="button"
            onClick={() => onQuickView(product)}
            aria-label={`View details for ${product.name}`}
            className={`flex h-[38px] w-[38px] items-center justify-center rounded-sm border transition ${
              isSilver
                ? 'border-[#CBD5E1]/25 text-[#E6EDF5] hover:border-[#CBD5E1]'
                : isCream
                ? 'border-[#0F2D21]/20 text-[#0F2D21] hover:border-[#D8A636] hover:text-[#9E731A]'
                : 'border-[#D8A636]/30 text-[#F2CE6B] hover:border-[#D8A636]'
            }`}
          >
            <Eye className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}

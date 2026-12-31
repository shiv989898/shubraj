import { useEffect, useRef } from 'react';
import { X, Heart, Phone } from 'lucide-react';
import { HallmarkSealIcon, StarGlintIcon, WhatsAppMark } from './BrandIcons';
import { BRAND, makeWhatsAppUrl } from '../data/siteData';

export default function ProductModal({ product, isSaved, onToggleSave, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (product) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [product]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    let pressedOutside = false;
    const onDown = (e) => {
      pressedOutside = outside(e);
    };
    const onUp = (e) => {
      if (pressedOutside && outside(e)) dialog.close();
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const isSilver = product?.brand === 'Sylvara By SRJ';
  const waMessage = product
    ? `Hello ${product.brand}! I would like to enquire about "${product.name}" (${product.meta}). Please share pricing, weight, and showroom availability.`
    : '';

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="product-modal-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      className={`luxe-modal m-auto w-[min(940px,94vw)] overflow-hidden rounded-sm border shadow-2xl ${
        isSilver
          ? 'border-[#CBD5E1]/25 bg-[#0A1628] text-[#E6EDF5]'
          : 'border-[#D8A636]/30 bg-[#133627] text-[#F4EFE4]'
      }`}
    >
      {product && (
        <div className="relative grid grid-cols-1 md:grid-cols-2">
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close product preview"
            className="absolute right-3.5 top-3.5 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-black/45 text-white backdrop-blur-md transition hover:bg-black/75"
          >
            <X className="h-4 w-4" />
          </button>

          <div className="relative aspect-[4/5] w-full overflow-hidden bg-black/30 md:aspect-auto md:min-h-[520px]">
            <img
              src={product.image}
              alt={product.name}
              className="h-full w-full object-cover"
            />
            <span
              className={`absolute left-4 top-4 rounded-full border px-3.5 py-1 text-[10px] font-semibold uppercase tracking-[0.2em] backdrop-blur-md ${
                isSilver
                  ? 'border-[#CBD5E1]/35 bg-[#07111F]/80 text-[#E6EDF5]'
                  : 'border-[#D8A636]/40 bg-[#0F2D21]/80 text-[#F2CE6B]'
              }`}
            >
              {product.brand}
            </span>
          </div>

          <div className="flex flex-col justify-between p-7 sm:p-9">
            <div>
              <p className={`eyebrow ${isSilver ? 'text-[#9FB2C9]' : 'text-[#E4B94F]'}`}>
                {product.categoryLabel} · {product.badge}
              </p>
              <h1
                id="product-modal-title"
                className="mt-2 font-serif text-3xl font-medium leading-tight text-white sm:text-4xl"
              >
                {product.name}
              </h1>
              <p className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-white/60">
                {product.meta}
              </p>

              <div className="my-6 h-px w-full bg-white/12" />

              <p className="text-sm leading-relaxed text-white/75">
                {product.description}
              </p>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-start gap-2.5 rounded-sm border border-white/12 bg-white/5 p-3">
                  <HallmarkSealIcon className={`mt-0.5 h-5 w-5 shrink-0 ${isSilver ? 'text-[#CBD5E1]' : 'text-[#D8A636]'}`} />
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-white">
                      100% Certified
                    </div>
                    <div className="text-xs text-white/65">{product.purity}</div>
                  </div>
                </div>
                <div className="flex items-start gap-2.5 rounded-sm border border-white/12 bg-white/5 p-3">
                  <StarGlintIcon className={`mt-0.5 h-5 w-5 shrink-0 ${isSilver ? 'text-[#CBD5E1]' : 'text-[#D8A636]'}`} />
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-white">
                      Lifetime Care
                    </div>
                    <div className="text-xs text-white/65">
                      Free cleaning &amp; polish
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <div className="flex flex-col gap-2.5 sm:flex-row">
                <a
                  href={makeWhatsAppUrl(waMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex flex-1 items-center justify-center gap-2 rounded-sm px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                    isSilver
                      ? 'bg-[#CBD5E1] text-[#07111F] hover:bg-white'
                      : 'bg-[#D8A636] text-[#0F2D21] hover:bg-[#F2CE6B]'
                  }`}
                >
                  <WhatsAppMark className="h-4 w-4" />
                  Enquire on WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => onToggleSave(product)}
                  aria-pressed={isSaved}
                  className={`flex items-center justify-center gap-2 rounded-sm border px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] transition ${
                    isSaved
                      ? isSilver
                        ? 'border-[#CBD5E1] bg-[#CBD5E1]/15 text-white'
                        : 'border-[#D8A636] bg-[#D8A636]/15 text-[#F2CE6B]'
                      : 'border-white/25 text-white hover:border-white'
                  }`}
                >
                  <Heart className={`h-4 w-4 ${isSaved ? 'fill-current' : ''}`} />
                  {isSaved ? 'Saved' : 'Shortlist'}
                </button>
              </div>
              <a
                href={BRAND.phoneHref}
                className="flex items-center justify-center gap-2 py-2 text-xs font-medium text-white/65 transition hover:text-white"
              >
                <Phone className="h-3.5 w-3.5" />
                Call Panchkula Showroom: {BRAND.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

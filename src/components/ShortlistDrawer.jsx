import { useEffect, useRef } from 'react';
import { X, Trash2, Heart } from 'lucide-react';
import { WhatsAppMark } from './BrandIcons';
import { BRAND, makeWhatsAppUrl } from '../data/siteData';

export default function ShortlistDrawer({
  open,
  items,
  activePage,
  onClose,
  onRemove,
  onClear,
  onNavigateCollections,
}) {
  const dialogRef = useRef(null);
  const isSilver = activePage === 'sylvara';

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open) {
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [open]);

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

  const waMessage =
    items.length > 0
      ? `Hello ${BRAND.name}! I shortlisted these pieces on your website and would love to know pricing & availability:\n\n${items
          .map((item, i) => `${i + 1}. ${item.name} (${item.meta})`)
          .join('\n')}`
      : '';

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="shortlist-drawer-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      className={`luxe-drawer border-l shadow-2xl ${
        isSilver
          ? 'border-[#CBD5E1]/20 bg-[#0A1628] text-[#E6EDF5]'
          : 'border-[#D8A636]/25 bg-[#123325] text-[#F4EFE4]'
      }`}
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div>
            <p className={`eyebrow ${isSilver ? 'text-[#9FB2C9]' : 'text-[#E4B94F]'}`}>
              Your Selection
            </p>
            <h1
              id="shortlist-drawer-title"
              className="mt-1 font-serif text-2xl font-medium text-white"
            >
              Shortlist ({items.length})
            </h1>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close shortlist"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div
                className={`flex h-16 w-16 items-center justify-center rounded-full border ${
                  isSilver
                    ? 'border-[#CBD5E1]/30 bg-white/5 text-[#CBD5E1]'
                    : 'border-[#D8A636]/35 bg-white/5 text-[#D8A636]'
                }`}
              >
                <Heart className="h-7 w-7" />
              </div>
              <h2 className="mt-5 font-serif text-2xl text-white">
                Your shortlist is empty
              </h2>
              <p className="mt-2 max-w-xs text-sm text-white/65">
                Save your favourite gold, diamond, and silver pieces to enquire
                about all of them in a single WhatsApp message.
              </p>
              <button
                type="button"
                onClick={() => {
                  dialogRef.current?.close();
                  onNavigateCollections();
                }}
                className={`mt-6 rounded-sm px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] transition ${
                  isSilver
                    ? 'bg-[#CBD5E1] text-[#07111F] hover:bg-white'
                    : 'bg-[#D8A636] text-[#0F2D21] hover:bg-[#F2CE6B]'
                }`}
              >
                Explore Collections
              </button>
            </div>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li
                  key={item.id}
                  className="flex gap-4 rounded-sm border border-white/12 bg-white/5 p-3"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-20 w-16 shrink-0 rounded-sm object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between">
                    <div>
                      <p
                        className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                          isSilver ? 'text-[#9FB2C9]' : 'text-[#E4B94F]'
                        }`}
                      >
                        {item.brand}
                      </p>
                      <h3 className="font-serif text-lg font-medium leading-tight text-white">
                        {item.name}
                      </h3>
                      <p className="mt-0.5 text-xs text-white/60">{item.meta}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    aria-label={`Remove ${item.name}`}
                    className="self-start p-1.5 text-white/50 transition hover:text-red-400"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className="space-y-3 border-t border-white/10 bg-black/20 p-6">
            <a
              href={makeWhatsAppUrl(waMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className={`flex w-full items-center justify-center gap-2 rounded-sm px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition ${
                isSilver
                  ? 'bg-[#CBD5E1] text-[#07111F] hover:bg-white'
                  : 'bg-[#D8A636] text-[#0F2D21] hover:bg-[#F2CE6B]'
              }`}
            >
              <WhatsAppMark className="h-4 w-4" />
              Send Shortlist on WhatsApp
            </a>
            <button
              type="button"
              onClick={onClear}
              className="w-full py-1.5 text-xs font-medium text-white/55 transition hover:text-white"
            >
              Clear Shortlist
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}

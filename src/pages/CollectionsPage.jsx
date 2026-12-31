import { useMemo, useState, useEffect, useRef } from 'react';
import { Search, SlidersHorizontal, X, ChevronDown, Check } from 'lucide-react';
import { GOLD_PRODUCTS, MARQUEE_COLLECTIONS } from '../data/siteData';
import MarqueeTicker from '../components/MarqueeTicker';
import ProductCard from '../components/ProductCard';

const CATEGORY_TABS = [
  { id: 'all', label: 'All Pieces' },
  { id: 'antique', label: 'Antique Collection' },
  { id: 'rings', label: 'Rings Collection' },
  { id: 'chains', label: 'Chains & Bracelets' },
];

const PURITY_OPTIONS = ['All', '22K Gold', '18K Gold', '14K Gold'];

export default function CollectionsPage({
  initialCategory = 'all',
  savedIds,
  onToggleSave,
  onQuickView,
}) {
  const [category, setCategory] = useState(initialCategory);
  const [purity, setPurity] = useState('All');
  const [purityOpen, setPurityOpen] = useState(false);
  const [query, setQuery] = useState('');
  const dropdownRef = useRef(null);

  useEffect(() => {
    setCategory(initialCategory || 'all');
  }, [initialCategory]);

  useEffect(() => {
    const onPointerDown = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setPurityOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setPurityOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const filtered = useMemo(() => {
    return GOLD_PRODUCTS.filter((item) => {
      if (category !== 'all' && item.category !== category) return false;
      if (purity !== 'All' && item.purity !== purity) return false;
      if (query.trim()) {
        const q = query.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          item.meta.toLowerCase().includes(q) ||
          item.badge.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [category, purity, query]);

  return (
    <main className="animate-page-enter bg-[#0F2D21] text-[#F4EFE4]">
      <section className="relative overflow-hidden bg-emerald-velvet-radial px-6 py-20 text-center lg:px-8">
        <div className="deco-grid-gold pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-3xl">
          <p className="eyebrow text-[#E4B94F]">Royal Gold House · Panchkula</p>
          <h1 className="mt-3 font-serif text-5xl font-normal text-white sm:text-6xl">
            Gold &amp; Diamond{' '}
            <em className="text-gold-gradient italic">Collections</em>
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-[#DCE3DE]/80 sm:text-base">
            Every piece handcrafted in BIS Hallmarked gold — antique heirlooms, sculptural diamond rings, and delicate chains crafted for generations.
          </p>
        </div>
      </section>

      <MarqueeTicker items={MARQUEE_COLLECTIONS} separator="◆" />

      {/* Filter Toolbar (Warm Cream) — flush under 68px sticky header */}
      <section className="sticky top-[68px] z-30 border-b border-[#D8A636]/25 bg-[#FAF7F0]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-4 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
            {CATEGORY_TABS.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setCategory(tab.id)}
                  className={`shrink-0 rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition ${
                    active
                      ? 'bg-[#0F2D21] text-[#F4F1EA]'
                      : 'border border-[#0F2D21]/18 bg-white text-[#23362C] hover:border-[#D8A636]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:w-56 sm:flex-none">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5A625C]" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search designs..."
                aria-label="Search collections"
                className="w-full rounded-sm border border-[#0F2D21]/15 bg-white py-2 pl-9 pr-8 text-sm text-[#0F2D21] placeholder:text-[#7D857E] focus:border-[#D8A636] focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#5A625C] hover:text-[#0F2D21]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div ref={dropdownRef} className="relative">
              <button
                type="button"
                onClick={() => setPurityOpen((o) => !o)}
                aria-haspopup="listbox"
                aria-expanded={purityOpen}
                className="flex min-w-[152px] items-center justify-between gap-2.5 rounded-sm border border-[#0F2D21]/18 bg-white px-3.5 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#0F2D21] transition hover:border-[#D8A636] focus:border-[#D8A636] focus:outline-none"
              >
                <span className="flex items-center gap-2">
                  <SlidersHorizontal className="h-3.5 w-3.5 text-[#C19026]" />
                  {purity === 'All' ? 'All Purities' : purity}
                </span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#5A625C] transition-transform duration-200 ${
                    purityOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {purityOpen && (
                <ul
                  role="listbox"
                  aria-label="Filter by purity"
                  className="animate-page-enter absolute right-0 top-[calc(100%+6px)] z-40 min-w-[172px] overflow-hidden rounded-sm border border-[#D8A636]/35 bg-[#FAF7F0] py-1 shadow-[0_18px_40px_-16px_rgba(15,45,33,0.35)]"
                >
                  {PURITY_OPTIONS.map((opt) => {
                    const selected = purity === opt;
                    return (
                      <li key={opt} role="option" aria-selected={selected}>
                        <button
                          type="button"
                          onClick={() => {
                            setPurity(opt);
                            setPurityOpen(false);
                          }}
                          className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-[11px] font-semibold uppercase tracking-[0.16em] transition ${
                            selected
                              ? 'bg-[#0F2D21] text-[#F2CE6B]'
                              : 'text-[#0F2D21] hover:bg-[#0F2D21]/8 hover:text-[#9E731A]'
                          }`}
                        >
                          <span>{opt === 'All' ? 'All Purities' : opt}</span>
                          {selected && <Check className="h-3.5 w-3.5 text-[#D8A636]" />}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FAF7F0] text-[#0F2D21]">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-8 lg:py-20">
        <div className="mb-8 flex items-center justify-between text-xs uppercase tracking-[0.18em] text-[#5A625C]">
          <span>
            Showing <strong className="text-[#0F2D21]">{filtered.length}</strong>{' '}
            {filtered.length === 1 ? 'creation' : 'creations'}
          </span>
          {(category !== 'all' || purity !== 'All' || query) && (
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setPurity('All');
                setQuery('');
              }}
              className="border-b border-[#D8A636] pb-0.5 text-[#9E731A] transition hover:text-[#0F2D21]"
            >
              Reset Filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="rounded-sm border border-[#D8A636]/25 bg-white py-20 text-center">
            <h2 className="font-serif text-3xl text-[#0F2D21]">No matching pieces found</h2>
            <p className="mt-2 text-sm text-[#5A625C]">
              Try adjusting your search or purity filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setCategory('all');
                setPurity('All');
                setQuery('');
              }}
              className="mt-6 rounded-sm bg-[#0F2D21] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F1EA]"
            >
              View All Pieces
            </button>
          </div>
        ) : (
          <div
            key={`${category}-${purity}`}
            className="animate-page-enter grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
          >
            {filtered.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                variant="cream"
                isSaved={savedIds.includes(product.id)}
                onToggleSave={onToggleSave}
                onQuickView={onQuickView}
              />
            ))}
          </div>
        )}
      </div>
      </section>
    </main>
  );
}

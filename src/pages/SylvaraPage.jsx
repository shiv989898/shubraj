import { useState, useMemo } from 'react';
import {
  SilverCrescentIcon,
  HallmarkSealIcon,
  ExchangeCycleIcon,
  KarigarNibIcon,
} from '../components/BrandIcons';
import { BRAND, MARQUEE_SYLVARA, SYLVARA_PRODUCTS } from '../data/siteData';
import MarqueeTicker from '../components/MarqueeTicker';
import ProductCard from '../components/ProductCard';

const TABS = [
  { id: 'all', label: 'All Silver' },
  { id: 'gifting', label: 'Gifting & Décor' },
  { id: 'jewellery', label: '925 Silver Jewellery' },
];

export default function SylvaraPage({ savedIds, onToggleSave, onQuickView }) {
  const [tab, setTab] = useState('all');

  const items = useMemo(() => {
    if (tab === 'all') return SYLVARA_PRODUCTS;
    return SYLVARA_PRODUCTS.filter((p) => p.category === tab);
  }, [tab]);

  return (
    <main className="animate-page-enter bg-[#050C17] text-[#E6EDF5]">
      {/* Dark Bluish Silver Hero */}
      <section className="relative overflow-hidden bg-midnight-velvet-radial">
        <div className="relative mx-auto flex max-w-5xl flex-col items-center px-6 py-16 text-center lg:px-8 lg:py-20">
          <img
            src={BRAND.sylvaraLogo}
            alt="Sylvara By SRJ"
            className="-my-6 h-40 w-auto object-contain opacity-95 sm:-my-8 sm:h-48"
          />

          <div className="mt-4 inline-flex items-center gap-3">
            <span className="h-[1px] w-7 bg-[#CBD5E1]/45" aria-hidden="true" />
            <span className="eyebrow text-[#A8BBD1]">
              Midnight Silver House · By SRJ
            </span>
            <span className="h-[1px] w-7 bg-[#CBD5E1]/45" aria-hidden="true" />
          </div>

          <h1 className="mt-5 font-serif text-5xl font-bold leading-[1.06] text-white sm:text-6xl lg:text-[68px]">
            Pure Silver.{' '}
            <em className="text-silver-gradient font-semibold italic">Timeless Grace.</em>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-[1.8] text-[#CBD5E1]/80 sm:text-base">
            Handcrafted 925 sterling silver jewellery, auspicious 999 pure silver gifting, and refined home décor — crafted in a cool, luminous world of its own.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3.5">
            <button
              type="button"
              onClick={() => setTab('gifting')}
              className="inline-flex h-[46px] items-center justify-center rounded-sm border border-[#CBD5E1] bg-[#CBD5E1] px-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#07111F] transition hover:border-white hover:bg-white"
            >
              Gifting &amp; Décor
            </button>
            <button
              type="button"
              onClick={() => setTab('jewellery')}
              className="inline-flex h-[46px] items-center justify-center rounded-sm border border-[#CBD5E1]/45 bg-transparent px-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#E6EDF5] transition hover:border-[#CBD5E1] hover:bg-[#CBD5E1]/10"
            >
              925 Silver Jewellery
            </button>
          </div>
        </div>
      </section>

      <MarqueeTicker items={MARQUEE_SYLVARA} variant="silver" separator="✦" />

      {/* 4 Promise Strip */}
      <section className="border-b border-[#CBD5E1]/15 bg-[#0A1628]">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 py-8 md:grid-cols-4 lg:px-8">
          <div className="flex items-center gap-3">
            <SilverCrescentIcon className="h-6 w-6 text-[#CBD5E1]" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#8FA3BA]">Purity</p>
              <p className="text-sm font-semibold text-white">999 Silver</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <HallmarkSealIcon className="h-6 w-6 text-[#CBD5E1]" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#8FA3BA]">Certified</p>
              <p className="text-sm font-semibold text-white">BIS Hallmark</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ExchangeCycleIcon className="h-6 w-6 text-[#CBD5E1]" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#8FA3BA]">Policy</p>
              <p className="text-sm font-semibold text-white">Easy Exchange</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <KarigarNibIcon className="h-6 w-6 text-[#CBD5E1]" />
            <div>
              <p className="text-[10px] uppercase tracking-[0.18em] text-[#8FA3BA]">Orders</p>
              <p className="text-sm font-semibold text-white">Custom Made</p>
            </div>
          </div>
        </div>
      </section>

      {/* Filter Tabs & Silver Product Grid */}
      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-24">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="eyebrow text-[#9FB2C9]">
              {tab === 'gifting'
                ? 'Celebrate Every Occasion'
                : tab === 'jewellery'
                ? 'Wear the Grace'
                : 'Sylvara Collection'}
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal text-white sm:text-5xl">
              {tab === 'gifting'
                ? 'Gifting & Décor'
                : tab === 'jewellery'
                ? '925 Silver Jewellery'
                : 'Silver Gifting & Jewellery'}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`rounded-full px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] transition ${
                  tab === t.id
                    ? 'bg-[#CBD5E1] text-[#07111F]'
                    : 'border border-[#CBD5E1]/25 bg-[#0C1C30] text-[#CBD5E1] hover:border-[#CBD5E1]'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div
          key={tab}
          className="animate-page-enter mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          {items.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              variant="silver"
              isSaved={savedIds.includes(product.id)}
              onToggleSave={onToggleSave}
              onQuickView={onQuickView}
            />
          ))}
        </div>
      </section>
    </main>
  );
}

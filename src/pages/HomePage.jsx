import { ArrowRight, ChevronDown } from 'lucide-react';
import {
  HallmarkSealIcon,
  KarigarNibIcon,
  StarGlintIcon,
  FacetDiamondIcon,
  ExchangeCycleIcon,
  SilverCrescentIcon,
  AtelierDivider,
} from '../components/BrandIcons';

const PILLAR_ICONS = {
  '01': HallmarkSealIcon,
  '02': KarigarNibIcon,
  '03': StarGlintIcon,
  '04': FacetDiamondIcon,
  '05': ExchangeCycleIcon,
  '06': SilverCrescentIcon,
};
import {
  BRAND,
  MARQUEE_HOME,
  HOME_CATEGORIES,
  DIFFERENCE_PILLARS,
  TRUST_STATS,
  GOLD_PRODUCTS,
  SHOWROOM_FAQS,
} from '../data/siteData';
import MarqueeTicker from '../components/MarqueeTicker';
import ScrollReveal from '../components/ScrollReveal';
import CountUpStat from '../components/CountUpStat';
import ProductCard from '../components/ProductCard';

const HERO_TABS = [
  { title: 'Gold Collection', sub: '22K Gold · Kundan · Temple', filter: 'antique' },
  { title: 'Diamond Jewellery', sub: 'GIA / IGI Certified', filter: 'rings' },
  { title: 'Antique Design', sub: 'Hallmarked · Antique Finish', filter: 'antique' },
  { title: 'Custom Orders', sub: 'Bespoke · Made To Order', filter: 'all' },
];

export default function HomePage({
  onNavigate,
  onOpenCollectionFilter,
  savedIds,
  onToggleSave,
  onQuickView,
}) {
  const featured = [
    GOLD_PRODUCTS[0],
    GOLD_PRODUCTS[5],
    GOLD_PRODUCTS[12],
    GOLD_PRODUCTS[4],
  ];

  return (
    <main className="animate-page-enter">
      {/* COMPLETE ABOVE-THE-FOLD HERO + 4-COLUMN STRIP + MARQUEE */}
      <div className="flex flex-col lg:min-h-[calc(100svh-68px)]">
        <section className="relative flex flex-1 flex-col justify-between overflow-hidden bg-emerald-velvet-radial text-[#F4F1EA]">
          <div className="relative mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 items-center gap-8 px-6 py-8 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-5">
            {/* Left Editorial Copy */}
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-3">
                <span className="h-[1px] w-7 bg-[#D8A636]" aria-hidden="true" />
                <span className="eyebrow text-[#E4B94F]">Shubhraj Jewels</span>
                <span className="h-[1px] w-7 bg-[#D8A636]" aria-hidden="true" />
              </div>

              <h1 className="mt-4 font-serif text-[clamp(2.5rem,4.7vw,4.45rem)] font-bold leading-[1.04] tracking-[-0.015em] text-[#F6F3EC]">
                Where Light
                <br />
                Meets <em className="text-gold-gradient font-semibold italic">Brilliance</em>
                <br />
                in Gold
              </h1>

              <p className="mt-4 max-w-lg text-[14px] leading-[1.7] text-[#E4EAE6]/85 sm:text-[15px]">
                A sanctuary of refined craftsmanship where 22K gold, certified diamonds, and graceful silver artistry come together — every piece hallmarked, every detail made to last generations.
              </p>

              <div className="mt-7 flex flex-wrap gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('collections')}
                  className="inline-flex h-[44px] items-center justify-center rounded-sm border border-[#E0B446] bg-gradient-to-r from-[#D8A636] to-[#F3D274] px-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#0F2D21] transition hover:brightness-105"
                >
                  Explore Collections
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex h-[44px] items-center justify-center rounded-sm border border-[#D8A636]/55 bg-transparent px-7 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#F3D274] transition hover:border-[#F3D274] hover:bg-[#1A4533]/60"
                >
                  Visit Showroom
                </button>
              </div>
            </div>

            {/* Right Framed Showcase Portrait — Fluidly Sized for Every Screen */}
            <div className="relative flex justify-center lg:col-span-6 lg:justify-end">
              <div className="gold-photo-sheen relative aspect-[4/4.2] w-full max-w-[430px] overflow-hidden rounded-xl border border-[#D8A636]/25 bg-[#183F30] shadow-[0_28px_65px_-28px_rgba(0,0,0,0.72)] lg:h-[clamp(290px,54svh,440px)] lg:w-auto lg:aspect-[1/1.04]">
                <img
                  src={BRAND.heroImage}
                  alt="Diamond Necklace Set by Shubhraj Jewels"
                  fetchPriority="high"
                  className="hero-zoom img-gold-grade h-full w-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C241A]/65 via-transparent to-transparent" />
                <p className="absolute bottom-4 left-5 text-[10px] font-medium uppercase tracking-[0.22em] text-[#E4EAE6]/90">
                  Diamond Necklace Set
                </p>
              </div>
            </div>
          </div>

          {/* Bottom 4-Column Feature Strip */}
          <div className="relative border-t border-white/10 bg-[#153A2A]/95">
            <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-white/10 lg:grid-cols-4">
              {HERO_TABS.map((tab, i) => (
                <button
                  key={tab.title}
                  type="button"
                  onClick={() => onOpenCollectionFilter(tab.filter)}
                  className={`group relative px-5 py-3.5 text-left transition hover:bg-[#1E4A38] sm:px-6 ${
                    i === 0 ? 'bg-[#1C4635]/90' : ''
                  }`}
                >
                  <span
                    className={`absolute inset-x-0 top-0 h-[2px] bg-[#D8A636] transition-opacity ${
                      i === 0 ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  />
                  <p className="font-serif text-[17px] leading-snug text-[#F4F1EA] sm:text-[18px]">
                    {tab.title}
                  </p>
                  <p className="mt-0.5 text-[11px] tracking-wide text-[#C8D4CC]">
                    {tab.sub}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </section>

        <MarqueeTicker items={MARQUEE_HOME} separator="●" />
      </div>

      {/* WARM CREAM SECTION — Curated Collections Bento Mosaic */}
      <section className="bg-[#FAF7F0] text-[#123124]">
        <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
          <ScrollReveal className="mx-auto max-w-2xl text-center">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#D8A636]" aria-hidden="true" />
              <span className="eyebrow text-[#9E731A]">Our Treasures</span>
              <span className="h-[1px] w-7 bg-[#D8A636]" aria-hidden="true" />
            </div>
            <h2 className="mt-4 font-serif text-4xl font-normal text-[#0F2D21] sm:text-5xl lg:text-6xl">
              Curated <em className="italic text-[#D8A636]">Collections</em>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5A625C] sm:text-base">
              Four chapters of craftsmanship — necklaces, rings, bangles, and earrings — each shaped in certified 22K gold and finished entirely by hand. Explore the collection that speaks to your occasion.
            </p>
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-12">
            {HOME_CATEGORIES.map((cat, idx) => {
              const spanClass =
                idx === 0
                  ? 'md:col-span-7 md:min-h-[430px]'
                  : idx === 1
                  ? 'md:col-span-5 md:min-h-[430px]'
                  : idx === 2
                  ? 'md:col-span-5 md:min-h-[400px]'
                  : 'md:col-span-7 md:min-h-[400px]';

              return (
                <ScrollReveal
                  key={cat.id}
                  delay={idx * 70}
                  className={`group gold-photo-sheen relative overflow-hidden rounded-sm border border-[#D8A636]/25 bg-[#183F30] shadow-[0_24px_55px_-28px_rgba(15,45,33,0.35)] min-h-[360px] ${spanClass}`}
                >
                  <img
                    src={cat.image}
                    alt={cat.alt}
                    loading="lazy"
                    className="img-gold-grade absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C261B]/95 via-[#0C261B]/42 to-transparent" />

                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute right-5 top-4 font-serif text-lg text-[#F2CE6B]/80"
                  >
                    0{idx + 1}
                  </span>

                  <div className="relative flex h-full flex-col justify-end p-7 sm:p-9">
                    <p className="eyebrow text-[#F2CE6B]">{cat.eyebrow}</p>
                    <h3 className="mt-2 font-serif text-3xl font-normal text-white sm:text-4xl">
                      {cat.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 max-w-md text-sm leading-relaxed text-white/80">
                      {cat.description}
                    </p>
                    <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                      <div className="flex flex-wrap gap-2">
                        {cat.tags.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-[#D8A636]/40 bg-[#0F2D21]/75 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-[#F2CE6B] backdrop-blur-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenCollectionFilter(cat.filterTarget)}
                        className="inline-flex items-center gap-2 rounded-sm bg-[#D8A636] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0F2D21] transition hover:bg-[#F2CE6B]"
                      >
                        Explore
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </button>
                    </div>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOREST GREEN SECTION — Two Houses Portal */}
      <section className="bg-[#0F2D21] py-20 text-[#F4F1EA] lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal className="mb-12 text-center">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#D8A636]" aria-hidden="true" />
              <span className="eyebrow text-[#F2CE6B]">Two Distinct Houses</span>
              <span className="h-[1px] w-7 bg-[#D8A636]" aria-hidden="true" />
            </div>
            <h2 className="mt-3 font-serif text-4xl font-normal text-white sm:text-5xl">
              Choose Your <em className="text-gold-gradient italic">Craft</em>
            </h2>
          </ScrollReveal>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Gold House */}
            <div className="group rounded-sm border border-[#D8A636]/35 bg-[#183F30] bg-emerald-velvet-radial p-9 transition duration-500 hover:border-[#D8A636] sm:p-12">
              <p className="eyebrow text-[#E4B94F]">House I · Forest Green &amp; Gold</p>
              <h3 className="mt-3 font-serif text-4xl text-white sm:text-5xl">
                Shubhraj <em className="text-gold-gradient italic">Gold</em>
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#E4EAE6]/80">
                22K antique bridal necklaces, GIA/IGI certified diamond solitaires, temple bangles, and bespoke heirlooms crafted with 100% BIS hallmark assurance.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('collections')}
                className="mt-8 inline-flex items-center gap-2.5 rounded-sm bg-[#D8A636] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F2D21] transition hover:bg-[#F2CE6B]"
              >
                Enter Gold Collection
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>

            {/* Silver House */}
            <div className="group rounded-sm border border-[#CBD5E1]/30 bg-[#0A1628] bg-midnight-velvet-radial p-9 transition duration-500 hover:border-[#CBD5E1] sm:p-12">
              <p className="eyebrow text-[#9FB2C9]">House II · Midnight Blue &amp; Silver</p>
              <h3 className="mt-3 font-serif text-4xl text-white sm:text-5xl">
                Sylvara <em className="text-silver-gradient italic">By SRJ</em>
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#CBD5E1]/80">
                Pure 999 silver idols &amp; auspicious coins, handcrafted 925 sterling silver jewellery, bridal potlis, and corporate festive gifting in a dedicated silver salon.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('sylvara')}
                className="mt-8 inline-flex items-center gap-2.5 rounded-sm bg-[#CBD5E1] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#07111F] transition hover:bg-white"
              >
                <SilverCrescentIcon className="h-4 w-4" />
                Enter Silver House
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* WARM CREAM SECTION — Handpicked Heirlooms */}
      <section className="border-y border-[#D8A636]/20 bg-[#F4EFE4] py-20 text-[#0F2D21] lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <ScrollReveal className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="eyebrow text-[#9E731A]">Signature Pieces</p>
              <h2 className="mt-2 font-serif text-4xl font-normal text-[#0F2D21] sm:text-5xl">
                Handpicked <em className="italic text-[#C19026]">Heirlooms</em>
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('collections')}
              className="group inline-flex items-center gap-2 border-b border-[#0F2D21] pb-1 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F2D21] transition hover:border-[#C19026] hover:text-[#9E731A]"
            >
              View All 17 Creations
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </ScrollReveal>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((product) => (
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
        </div>
      </section>

      {/* FOREST GREEN SECTION — The Shubhraj Difference (Editorial Split Ledger) */}
      <section className="bg-[#133627] py-20 text-[#F4F1EA] lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          {/* Left Editorial Anchor + Trust Stats */}
          <ScrollReveal className="lg:col-span-5 lg:self-center">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#D8A636]" aria-hidden="true" />
              <span className="eyebrow text-[#E4B94F]">Why Shubhraj</span>
            </div>
            <h2 className="mt-4 font-serif text-4xl font-bold leading-[1.06] text-white sm:text-5xl lg:text-[56px]">
              The Shubhraj
              <br />
              <em className="text-gold-gradient font-semibold italic">Difference</em>
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-[1.8] text-[#DCE3DE]/75 sm:text-[15px]">
              Six promises upheld across every ornament, every carat, and every generation we serve in Panchkula.
            </p>

            {/* Stacked Trust Figures */}
            <div className="mt-10 divide-y divide-[#D8A636]/20 border-y border-[#D8A636]/20">
              {TRUST_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex items-baseline justify-between gap-4 py-4"
                >
                  <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#DCE3DE]/75">
                    {stat.label}
                  </span>
                  <span className="text-gold-gradient font-serif text-3xl font-semibold sm:text-4xl">
                    {stat.value}
                    {stat.suffix}
                  </span>
                </div>
              ))}
            </div>
          </ScrollReveal>

          {/* Right Open-Canvas Hairline Ledger (Zero Generic Boxes) */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#D8A636]/22 border-y border-[#D8A636]/22">
              {DIFFERENCE_PILLARS.map((pillar, i) => {
                const Icon = PILLAR_ICONS[pillar.num] || StarGlintIcon;
                return (
                  <ScrollReveal
                    key={pillar.num}
                    delay={i * 45}
                    className="group relative py-7 pl-0 transition-all duration-300 sm:py-8 sm:pl-2"
                  >
                    {/* Subtle hover gold hairline */}
                    <span
                      aria-hidden="true"
                      className="absolute bottom-5 left-0 top-5 w-[2px] origin-top scale-y-0 bg-[#D8A636] transition-transform duration-300 group-hover:scale-y-100"
                    />
                    <div className="flex items-start gap-5 transition-transform duration-300 group-hover:translate-x-2.5 sm:gap-7">
                      <span className="w-8 shrink-0 pt-1 font-serif text-xl font-medium text-[#D8A636]/80 transition-colors group-hover:text-[#F3D274]">
                        {pillar.num}
                      </span>
                      <div className="flex-1">
                        <div className="flex items-center justify-between gap-4">
                          <h3 className="font-serif text-2xl font-semibold text-white transition-colors group-hover:text-[#E8CF8A] sm:text-[28px]">
                            {pillar.title}
                          </h3>
                          <Icon className="h-6 w-6 shrink-0 text-[#D8A636]/75 transition-transform duration-300 group-hover:scale-110 group-hover:text-[#F3D274]" />
                        </div>
                        <p className="mt-2 max-w-xl text-sm leading-[1.75] text-[#DCE3DE]/72">
                          {pillar.description}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* WARM CREAM SECTION — Our Heritage (What Is Shubhraj Jewels) */}
      <section className="border-b border-[#D8A636]/20 bg-[#F4EFE4] py-20 text-[#0F2D21] lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <ScrollReveal className="lg:col-span-5">
            <div className="rounded-sm border border-[#D8A636]/35 bg-[#0F2D21] bg-emerald-velvet-radial p-10 text-center text-[#F4F1EA] shadow-[0_24px_55px_-28px_rgba(15,45,33,0.45)] sm:p-12">
              <p className="eyebrow text-[#F2CE6B]">Est. in Trust &amp; Craft</p>
              <img
                src={BRAND.logo}
                alt="Shubhraj Jewels"
                loading="lazy"
                className="mx-auto my-6 h-36 w-auto object-contain sm:h-44"
              />
              <AtelierDivider className="mx-auto my-6" />
              <p className="mt-6 font-serif text-2xl italic leading-snug text-[#EAD8A4]">
                “A cherished symbol of emotion and legacy.”
              </p>
              <p className="mt-8 text-[11px] uppercase tracking-[0.22em] text-[#C8D4CC]/75">
                {BRAND.addressShort}
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={70} className="lg:col-span-7">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#D8A636]" aria-hidden="true" />
              <span className="eyebrow text-[#9E731A]">Our Heritage</span>
            </div>
            <h2 className="mt-3 font-serif text-4xl font-normal leading-tight text-[#0F2D21] sm:text-5xl">
              Crafting Memories{' '}
              <em className="italic text-[#C19026]">For Generations</em>
            </h2>
            <p className="mt-6 text-sm leading-[1.8] text-[#4A534D] sm:text-[15px]">
              SHUBHRAJ JEWELS is a sanctuary of refined craftsmanship where luxury meets authenticity with effortless grace. Our collections are thoughtfully adorned with timeless gold, luminous diamonds, and graceful silver creations that blend traditional charm with contemporary brilliance.
            </p>
            <p className="mt-4 text-sm leading-[1.8] text-[#4A534D] sm:text-[15px]">
              Every ornament is certified with 100% hallmark assurance, reflecting our steadfast commitment to purity, transparency, and trust. From intricately traditional masterpieces to modern minimalist treasures, we present an extraordinary variety crafted to complement every occasion and personality. We also offer an exquisite range of silver gifting articles, thoughtfully curated to celebrate every occasion with elegance, sentiment, and timeless charm.
            </p>
            <p className="mt-4 text-sm leading-[1.8] text-[#4A534D] sm:text-[15px]">
              Dedicated to impeccable service and meaningful customer experiences, SHUBHRAJ JEWELS aspires to provide jewellery that not only enhances beauty but also becomes a cherished symbol of emotion and legacy.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="group inline-flex items-center gap-2 rounded-sm bg-[#0F2D21] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F1EA] transition hover:bg-[#1E4A38]"
              >
                Read Our Story
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 rounded-sm border border-[#0F2D21]/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F2D21] transition hover:border-[#D8A636] hover:text-[#9E731A]"
              >
                Visit Showroom
              </button>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* WARM CREAM SECTION — Purity & Assurance FAQ */}
      <section className="bg-[#FAF7F0] py-20 text-[#0F2D21] lg:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <ScrollReveal className="text-center">
            <p className="eyebrow text-[#9E731A]">Common Questions</p>
            <h2 className="mt-2 font-serif text-4xl font-normal text-[#0F2D21] sm:text-5xl">
              Purity &amp; <em className="italic text-[#C19026]">Assurance</em>
            </h2>
          </ScrollReveal>

          <div className="mt-12 divide-y divide-[#0F2D21]/15 border-y border-[#0F2D21]/15">
            {SHOWROOM_FAQS.map((faq) => (
              <details key={faq.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-serif text-2xl font-medium text-[#0F2D21]">
                  <span>{faq.q}</span>
                  <ChevronDown className="faq-icon h-5 w-5 shrink-0 text-[#C19026] transition-transform duration-300" />
                </summary>
                <p className="faq-content mt-3 max-w-2xl text-sm leading-relaxed text-[#525B55]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

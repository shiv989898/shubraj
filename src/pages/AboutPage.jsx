import { ArrowRight } from 'lucide-react';
import {
  FacetDiamondIcon,
  HallmarkSealIcon,
  GiftCoffretIcon,
  StarGlintIcon,
  KarigarNibIcon,
  ExchangeCycleIcon,
  SilverCrescentIcon,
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
  MARQUEE_ABOUT,
  DIFFERENCE_PILLARS,
  TRUST_STATS,
} from '../data/siteData';
import MarqueeTicker from '../components/MarqueeTicker';
import ScrollReveal from '../components/ScrollReveal';
import CountUpStat from '../components/CountUpStat';

export default function AboutPage({ onNavigate }) {
  return (
    <main className="animate-page-enter bg-[#0F2D21] text-[#F4EFE4]">
      <section className="relative overflow-hidden bg-emerald-velvet-radial">
        <div className="deco-grid-gold pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 lg:grid-cols-12 lg:px-8 lg:py-24">
          <div className="lg:col-span-6">
            <p className="eyebrow text-[#E4B94F]">About Shubhraj Jewels</p>
            <h1 className="mt-4 font-serif text-5xl font-normal leading-[1.06] text-white sm:text-6xl">
              A Sanctuary Of{' '}
              <em className="text-gold-gradient italic">Refined Craftsmanship</em>
            </h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-[#DCE3DE]/80">
              Where luxury meets authenticity with effortless grace, and every ornament carries 100% BIS hallmark assurance.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => onNavigate('collections')}
                className="inline-flex items-center gap-2 rounded-sm bg-[#D8A636] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F2D21] transition hover:bg-[#F2CE6B]"
              >
                Explore Collections
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center gap-2 rounded-sm border border-[#D8A636]/45 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:border-[#D8A636] hover:text-[#F2CE6B]"
              >
                Visit Showroom
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="arch-frame overflow-hidden border border-[#D8A636]/40 bg-[#183F30] shadow-2xl">
              <img
                src={BRAND.aboutImage}
                alt="Shubhraj Jewels Showroom"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <MarqueeTicker items={MARQUEE_ABOUT} separator="◆" />

      <section className="bg-[#FAF7F0] text-[#0F2D21]">
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-24">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow text-[#9E731A]">Who We Are</p>
          <h2 className="mt-3 font-serif text-4xl font-normal text-[#0F2D21] sm:text-5xl">
            Luxury, Meet <em className="italic text-[#C19026]">Authenticity</em>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#525B55]">
            SHUBHRAJ JEWELS is a sanctuary of refined craftsmanship where luxury meets authenticity with effortless grace.
          </p>
        </ScrollReveal>

        <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-3">
          <ScrollReveal className="rounded-sm border border-[#D8A636]/25 bg-white p-8 shadow-sm">
            <FacetDiamondIcon className="h-7 w-7 text-[#D8A636]" />
            <p className="eyebrow mt-5 text-[#9E731A]">Our Collections</p>
            <h3 className="mt-2 font-serif text-3xl text-[#0F2D21]">
              Timeless Gold, Luminous Diamonds
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#5A625C]">
              Our collections are thoughtfully adorned with timeless gold, luminous diamonds, and graceful silver creations that blend traditional charm with contemporary brilliance.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={70} className="rounded-sm border border-[#D8A636]/25 bg-white p-8 shadow-sm">
            <HallmarkSealIcon className="h-7 w-7 text-[#D8A636]" />
            <p className="eyebrow mt-5 text-[#9E731A]">Purity &amp; Variety</p>
            <h3 className="mt-2 font-serif text-3xl text-[#0F2D21]">
              Purity, Transparency &amp; Trust
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#5A625C]">
              Every ornament is certified with 100% hallmark assurance. From intricately traditional masterpieces to modern minimalist treasures, every piece honours every occasion.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={140} className="rounded-sm border border-[#D8A636]/25 bg-white p-8 shadow-sm">
            <GiftCoffretIcon className="h-7 w-7 text-[#D8A636]" />
            <p className="eyebrow mt-5 text-[#9E731A]">Gifting &amp; Service</p>
            <h3 className="mt-2 font-serif text-3xl text-[#0F2D21]">
              Gifts With Sentiment
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#5A625C]">
              We also offer an exquisite range of silver gifting articles curated to celebrate every milestone with elegance, sentiment, and timeless charm.
            </p>
          </ScrollReveal>
        </div>

        <ScrollReveal className="mt-20 border-y border-[#0F2D21]/15 py-14 text-center">
          <StarGlintIcon className="mx-auto h-6 w-6 text-[#D8A636]" />
          <blockquote className="mx-auto mt-5 max-w-3xl font-serif text-3xl italic leading-snug text-[#0F2D21] sm:text-4xl">
            “Jewellery that not only enhances beauty, but becomes a cherished symbol of emotion and legacy.”
          </blockquote>
          <p className="eyebrow mt-5 text-[#9E731A]">— Shubhraj Jewels</p>
        </ScrollReveal>
      </div>
      </section>

      <section className="border-t border-[#D8A636]/20 bg-[#133627] py-20 lg:py-28">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="lg:col-span-5 lg:self-center">
            <div className="inline-flex items-center gap-3">
              <span className="h-[1px] w-7 bg-[#D8A636]" aria-hidden="true" />
              <span className="eyebrow text-[#E4B94F]">Why Shubhraj</span>
            </div>
            <h2 className="mt-4 font-serif text-4xl font-bold leading-[1.06] text-white sm:text-5xl">
              The Shubhraj
              <br />
              <em className="text-gold-gradient font-semibold italic">Difference</em>
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-[1.8] text-[#DCE3DE]/75">
              Six promises upheld across every ornament, every carat, and every generation we serve.
            </p>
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
          </div>

          <div className="lg:col-span-7">
            <div className="divide-y divide-[#D8A636]/22 border-y border-[#D8A636]/22">
              {DIFFERENCE_PILLARS.map((pillar) => {
                const Icon = PILLAR_ICONS[pillar.num] || StarGlintIcon;
                return (
                  <div
                    key={pillar.num}
                    className="group relative py-7 pl-0 transition-all duration-300 sm:py-8 sm:pl-2"
                  >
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
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

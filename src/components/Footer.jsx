import { MapPin, Phone, Mail, Clock, ArrowUpRight } from 'lucide-react';
import { WhatsAppMark } from './BrandIcons';
import { BRAND, makeWhatsAppUrl } from '../data/siteData';

export default function Footer({ activePage, onNavigate }) {
  const isSilver = activePage === 'sylvara';

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'Heritage & Story' },
    { id: 'collections', label: 'Gold & Diamond Collections' },
    { id: 'sylvara', label: 'Sylvara By SRJ (Silver)' },
    { id: 'contact', label: 'Contact & Showroom' },
  ];

  return (
    <footer
      className={`border-t transition-colors duration-500 ${
        isSilver
          ? 'border-[#CBD5E1]/15 bg-[#040912] text-[#DCE5F0]'
          : 'border-[#D8A636]/20 bg-[#0C261B] text-[#E9E4D8]'
      }`}
    >
      {/* Top Banner */}
      <div className={`border-b ${isSilver ? 'border-white/10' : 'border-[#D8A636]/15'}`}>
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-6 py-14 md:flex-row md:items-center lg:px-8">
          <div>
            <p className={`eyebrow ${isSilver ? 'text-[#9FB2C9]' : 'text-[#E4B94F]'}`}>
              Begin Your Journey
            </p>
            <h2 className="mt-2 font-serif text-4xl font-normal text-white sm:text-5xl">
              Crafting Memories{' '}
              <em className={isSilver ? 'text-silver-gradient' : 'text-gold-gradient'}>
                For Generations
              </em>
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/65">
              Visit our Panchkula showroom or connect directly with our specialists for bridal sets, certified solitaires, and pure silver gifting.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <a
              href={makeWhatsAppUrl('Hello Shubhraj Jewels! I would like to enquire about your collection.')}
              target="_blank"
              rel="noopener noreferrer"
              className={`inline-flex h-[46px] items-center justify-center gap-2 rounded-sm border px-6 text-xs font-semibold uppercase tracking-[0.2em] whitespace-nowrap transition ${
                isSilver
                  ? 'border-[#CBD5E1] bg-[#CBD5E1] text-[#07111F] hover:border-white hover:bg-white'
                  : 'border-[#D8A636] bg-[#D8A636] text-[#0F2D21] hover:border-[#F2CE6B] hover:bg-[#F2CE6B]'
              }`}
            >
              <WhatsAppMark className="h-[18px] w-[18px] shrink-0" />
              Chat on WhatsApp
            </a>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className={`inline-flex h-[46px] items-center justify-center gap-2 rounded-sm border px-6 text-xs font-semibold uppercase tracking-[0.2em] whitespace-nowrap transition ${
                isSilver
                  ? 'border-[#CBD5E1]/60 bg-transparent text-[#E6EDF5] hover:border-[#CBD5E1] hover:bg-[#CBD5E1]/10'
                  : 'border-[#D8A636]/65 bg-transparent text-[#F2CE6B] hover:border-[#F2CE6B] hover:bg-[#183F30]'
              }`}
            >
              Book Visit
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Grid */}
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
        <div>
          <img
            src={BRAND.logo}
            alt="Shubhraj Jewels"
            loading="lazy"
            className="h-24 w-auto object-contain"
          />
          <p className="mt-4 text-sm leading-relaxed text-white/60">
            A sanctuary of refined craftsmanship where BIS Hallmarked 22K gold, certified diamonds, and graceful Sylvara silver creations come together.
          </p>
        </div>

        <div>
          <h3 className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${isSilver ? 'text-[#9FB2C9]' : 'text-[#E4B94F]'}`}>
            Explore
          </h3>
          <ul className="mt-5 space-y-3 text-sm text-white/70">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => onNavigate(link.id)}
                  className={`transition ${isSilver ? 'hover:text-white' : 'hover:text-[#F2CE6B]'}`}
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${isSilver ? 'text-[#9FB2C9]' : 'text-[#E4B94F]'}`}>
            Showroom
          </h3>
          <ul className="mt-5 space-y-3.5 text-sm text-white/70">
            <li className="flex items-start gap-2.5">
              <MapPin className={`mt-1 h-4 w-4 shrink-0 ${isSilver ? 'text-[#9FB2C9]' : 'text-[#D8A636]'}`} />
              <a
                href={BRAND.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                {BRAND.address}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className={`h-4 w-4 shrink-0 ${isSilver ? 'text-[#9FB2C9]' : 'text-[#D8A636]'}`} />
              <a href={BRAND.phoneHref} className="transition hover:text-white">
                {BRAND.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className={`h-4 w-4 shrink-0 ${isSilver ? 'text-[#9FB2C9]' : 'text-[#D8A636]'}`} />
              <a href={`mailto:${BRAND.email}`} className="transition hover:text-white">
                {BRAND.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className={`text-[11px] font-semibold uppercase tracking-[0.22em] ${isSilver ? 'text-[#9FB2C9]' : 'text-[#E4B94F]'}`}>
            Hours
          </h3>
          <div className="mt-5 space-y-2.5 text-sm text-white/70">
            <div className="flex items-start gap-2.5">
              <Clock className={`mt-1 h-4 w-4 shrink-0 ${isSilver ? 'text-[#9FB2C9]' : 'text-[#D8A636]'}`} />
              <div>
                <p>{BRAND.hours.weekday}</p>
                <p className="mt-1">{BRAND.hours.sunday}</p>
              </div>
            </div>
            <div className="pt-3">
              <a
                href={BRAND.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 border-b pb-1 text-xs uppercase tracking-[0.18em] transition ${
                  isSilver
                    ? 'border-[#CBD5E1]/40 text-[#CBD5E1] hover:border-white hover:text-white'
                    : 'border-[#D8A636]/40 text-[#F2CE6B] hover:border-[#D8A636]'
                }`}
              >
                Directions on Google Maps
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-6 py-5 text-xs text-white/45 sm:flex-row lg:px-8">
          <p>© {new Date().getFullYear()} Shubhraj Jewels. All Rights Reserved.</p>
          <p>Royal Gold House · Sylvara Silver House · Panchkula</p>
        </div>
      </div>
    </footer>
  );
}

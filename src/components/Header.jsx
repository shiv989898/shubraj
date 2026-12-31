import { useState } from 'react';
import { Menu, X, Heart, Phone } from 'lucide-react';
import { SilverCrescentIcon, FacetDiamondIcon } from './BrandIcons';
import { BRAND } from '../data/siteData';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'collections', label: 'Collections' },
  { id: 'sylvara', label: 'Sylvara By SRJ' },
  { id: 'contact', label: 'Contact Us' },
];

export default function Header({
  activePage,
  onNavigate,
  shortlistCount,
  onOpenShortlist,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isSilver = activePage === 'sylvara';

  const handleNav = (id) => {
    onNavigate(id);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full border-b backdrop-blur-md transition-colors duration-500 ${
        isSilver
          ? 'border-[#CBD5E1]/15 bg-[#0A1628]/95'
          : 'border-[#D8A636]/20 bg-[#18442F]/96'
      }`}
    >
      <div className="mx-auto flex h-[68px] max-w-7xl items-center justify-between gap-4 px-5 sm:px-6 lg:px-8">
        {/* Brand Logo — Transparent, borderless, crisp sizing */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          aria-label="Shubhraj Jewels Home"
          className="flex shrink-0 items-center focus:outline-none"
        >
          <img
            src={BRAND.logo}
            alt="SRJ — Shubhraj Jewels"
            className="h-[58px] w-auto object-contain transition-transform duration-300 hover:scale-[1.03] sm:h-[62px]"
          />
        </button>

        {/* Centered Desktop Navigation */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-7 lg:flex xl:gap-9"
        >
          {NAV_ITEMS.map((item) => {
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`group relative py-1.5 text-[11px] font-medium uppercase tracking-[0.2em] whitespace-nowrap transition-colors ${
                  active
                    ? 'text-white'
                    : isSilver
                    ? 'text-[#A8BBD1] hover:text-white'
                    : 'text-[#E4B94F]/90 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-1/2 h-[1.5px] w-5 -translate-x-1/2 origin-center transition-transform duration-300 ${
                    isSilver ? 'bg-[#CBD5E1]' : 'bg-[#F2CE6B]'
                  } ${active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-75'}`}
                />
              </button>
            );
          })}
        </nav>

        {/* Right Controls — Quiet Editorial Hairline Actions */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => handleNav(isSilver ? 'home' : 'sylvara')}
            title={isSilver ? 'Switch to Gold House' : 'Switch to Silver House'}
            className={`hidden items-center gap-1.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] whitespace-nowrap transition-colors md:inline-flex ${
              isSilver
                ? 'text-[#E4B94F] hover:text-[#F2CE6B]'
                : 'text-[#CBD5E1]/90 hover:text-white'
            }`}
          >
            {isSilver ? (
              <FacetDiamondIcon className="h-4 w-4" />
            ) : (
              <SilverCrescentIcon className="h-4 w-4" />
            )}
            <span>{isSilver ? 'Gold' : 'Silver'}</span>
          </button>

          <span
            aria-hidden="true"
            className="hidden h-4 w-px bg-white/15 md:inline-block"
          />

          <button
            type="button"
            onClick={onOpenShortlist}
            aria-label={`Open shortlist (${shortlistCount} items)`}
            className={`relative flex items-center gap-1.5 py-1 text-[11px] font-medium uppercase tracking-[0.18em] whitespace-nowrap transition-colors ${
              isSilver
                ? 'text-[#E6EDF5] hover:text-white'
                : 'text-[#F4F1EA] hover:text-[#F2CE6B]'
            }`}
          >
            <Heart
              className={`h-4 w-4 transition-transform duration-200 ${
                shortlistCount > 0
                  ? isSilver
                    ? 'fill-[#CBD5E1] text-[#CBD5E1]'
                    : 'fill-[#E4B94F] text-[#E4B94F]'
                  : ''
              }`}
            />
            <span className="hidden sm:inline">Shortlist</span>
            {shortlistCount > 0 && (
              <span
                className={`ml-0.5 flex h-[17px] min-w-[17px] items-center justify-center rounded-full px-1 text-[9px] font-bold leading-none ${
                  isSilver
                    ? 'bg-[#CBD5E1] text-[#07111F]'
                    : 'bg-[#D8A636] text-[#0F2D21]'
                }`}
              >
                {shortlistCount}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`flex h-9 w-9 items-center justify-center rounded-sm border transition lg:hidden ${
              isSilver
                ? 'border-[#CBD5E1]/25 text-[#E6EDF5]'
                : 'border-[#D8A636]/35 text-[#F4F1EA]'
            }`}
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer Panel */}
      <div
        className={`mobile-menu-panel lg:hidden ${
          isSilver ? 'bg-[#0C1C30]' : 'bg-[#153A2A]'
        }`}
        data-open={mobileOpen ? 'true' : 'false'}
      >
        <div className="mobile-menu-inner">
          <nav aria-label="Mobile" className="flex flex-col space-y-1 border-t border-white/10 px-6 py-4">
            {NAV_ITEMS.map((item) => {
              const active = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNav(item.id)}
                  className={`rounded-sm px-4 py-2.5 text-left text-xs font-medium uppercase tracking-[0.2em] transition ${
                    active
                      ? 'bg-white/12 text-white'
                      : isSilver
                      ? 'text-[#A8BBD1] hover:text-white'
                      : 'text-[#E4B94F] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleNav(isSilver ? 'home' : 'sylvara')}
              className={`mt-2 flex items-center justify-center gap-2 rounded-sm border px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] transition ${
                isSilver
                  ? 'border-[#D8A636]/45 text-[#F2CE6B]'
                  : 'border-[#CBD5E1]/35 text-[#DCE5F0]'
              }`}
            >
              {isSilver ? (
                <FacetDiamondIcon className="h-3.5 w-3.5" />
              ) : (
                <SilverCrescentIcon className="h-3.5 w-3.5" />
              )}
              {isSilver ? 'Switch to Gold House' : 'Switch to Silver House'}
            </button>
            <a
              href={BRAND.phoneHref}
              className="mt-2 flex items-center gap-2 border-t border-white/10 px-4 pt-3 text-xs text-white/75"
            >
              <Phone className="h-3.5 w-3.5 text-[#E4B94F]" />
              {BRAND.phoneDisplay} · {BRAND.addressShort}
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}

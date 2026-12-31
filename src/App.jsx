import { useEffect, useState, useCallback, useRef } from 'react';
import { ArrowUp } from 'lucide-react';
import { WhatsAppMark } from './components/BrandIcons';
import { BRAND, makeWhatsAppUrl } from './data/siteData';
import Header from './components/Header';
import Footer from './components/Footer';
import ProductModal from './components/ProductModal';
import ShortlistDrawer from './components/ShortlistDrawer';
import OpeningCurtain from './components/OpeningCurtain';
import PageTransition from './components/PageTransition';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import CollectionsPage from './pages/CollectionsPage';
import SylvaraPage from './pages/SylvaraPage';
import ContactPage from './pages/ContactPage';

const VALID_PAGES = ['home', 'about', 'collections', 'sylvara', 'contact'];
const PAGE_LABELS = {
  home: 'Shubhraj Jewels',
  about: 'Our Heritage',
  collections: 'Gold & Diamonds',
  sylvara: 'Sylvara Silver',
  contact: 'Showroom',
};
const STORAGE_KEY = 'shubhraj_shortlist_v1';

function getInitialPage() {
  const hash = window.location.hash.replace('#', '').toLowerCase();
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState(getInitialPage);
  const [collectionCategory, setCollectionCategory] = useState('all');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [shortlistOpen, setShortlistOpen] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);
  const [toast, setToast] = useState(null);

  // Page open/close curtain transition state
  const [transitionState, setTransitionState] = useState('idle'); // 'idle' | 'entering' | 'exiting'
  const [transitionTarget, setTransitionTarget] = useState({
    world: 'gold',
    label: '',
  });
  const navTimerRef = useRef(null);

  const [shortlist, setShortlist] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(shortlist));
    } catch {
      // ignore storage errors
    }
  }, [shortlist]);

  // Sync body world attribute for smooth theme switching (Emerald Green vs Midnight Bluish Silver)
  useEffect(() => {
    document.body.dataset.world = activePage === 'sylvara' ? 'silver' : 'gold';
  }, [activePage]);

  useEffect(() => {
    const onHashChange = () => {
      const page = getInitialPage();
      setActivePage(page);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    const onScroll = () => setShowTopBtn(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = useCallback((message) => {
    setToast(message);
    window.clearTimeout(window.__sjToastTimer);
    window.__sjToastTimer = window.setTimeout(() => setToast(null), 2600);
  }, []);

  const navigate = useCallback(
    (page) => {
      if (page === activePage) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const prefersReduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (prefersReduced) {
        setActivePage(page);
        window.location.hash = page === 'home' ? '' : page;
        window.scrollTo({ top: 0 });
        return;
      }

      window.clearTimeout(navTimerRef.current);
      setTransitionTarget({
        world: page === 'sylvara' ? 'silver' : 'gold',
        label: PAGE_LABELS[page] || 'Shubhraj Jewels',
      });
      setTransitionState('entering');

      navTimerRef.current = window.setTimeout(() => {
        setActivePage(page);
        window.location.hash = page === 'home' ? '' : page;
        window.scrollTo({ top: 0 });
        setTransitionState('exiting');

        navTimerRef.current = window.setTimeout(() => {
          setTransitionState('idle');
        }, 430);
      }, 340);
    },
    [activePage]
  );

  const openCollectionFilter = useCallback(
    (category) => {
      setCollectionCategory(category);
      navigate('collections');
    },
    [navigate]
  );

  const toggleSave = useCallback(
    (product) => {
      setShortlist((prev) => {
        const exists = prev.some((item) => item.id === product.id);
        if (exists) {
          showToast(`Removed "${product.name}" from shortlist`);
          return prev.filter((item) => item.id !== product.id);
        }
        showToast(`Saved "${product.name}" to shortlist`);
        return [...prev, product];
      });
    },
    [showToast]
  );

  const removeFromShortlist = useCallback((id) => {
    setShortlist((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearShortlist = useCallback(() => {
    setShortlist([]);
    showToast('Shortlist cleared');
  }, [showToast]);

  const savedIds = shortlist.map((p) => p.id);
  const isSilver = activePage === 'sylvara';

  return (
    <div
      className={`min-h-screen flex flex-col transition-colors duration-500 ${
        isSilver ? 'bg-[#050C17] text-[#E6EDF5]' : 'bg-[#0F2D21] text-[#F4F1EA]'
      }`}
    >
      {/* Theatrical Opening Split-Door Curtain */}
      <OpeningCurtain />

      {/* Full-Screen Opening/Closing Page Transition Sweep */}
      <PageTransition
        state={transitionState}
        targetWorld={transitionTarget.world}
        label={transitionTarget.label}
      />

      <Header
        activePage={activePage}
        onNavigate={navigate}
        shortlistCount={shortlist.length}
        onOpenShortlist={() => setShortlistOpen(true)}
      />

      <div className="flex-1">
        {activePage === 'home' && (
          <HomePage
            onNavigate={navigate}
            onOpenCollectionFilter={openCollectionFilter}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onQuickView={setQuickViewProduct}
          />
        )}
        {activePage === 'about' && <AboutPage onNavigate={navigate} />}
        {activePage === 'collections' && (
          <CollectionsPage
            initialCategory={collectionCategory}
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onQuickView={setQuickViewProduct}
          />
        )}
        {activePage === 'sylvara' && (
          <SylvaraPage
            savedIds={savedIds}
            onToggleSave={toggleSave}
            onQuickView={setQuickViewProduct}
          />
        )}
        {activePage === 'contact' && <ContactPage />}
      </div>

      <Footer activePage={activePage} onNavigate={navigate} />

      <ProductModal
        product={quickViewProduct}
        isSaved={quickViewProduct ? savedIds.includes(quickViewProduct.id) : false}
        onToggleSave={toggleSave}
        onClose={() => setQuickViewProduct(null)}
      />

      <ShortlistDrawer
        open={shortlistOpen}
        items={shortlist}
        activePage={activePage}
        onClose={() => setShortlistOpen(false)}
        onRemove={removeFromShortlist}
        onClear={clearShortlist}
        onNavigateCollections={() => navigate('collections')}
      />

      {/* Floating WhatsApp Concierge */}
      <a
        href={makeWhatsAppUrl(`Hello ${BRAND.name}! I am browsing your website and would like assistance.`)}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Shubhraj Jewels on WhatsApp"
        className={`fixed bottom-5 right-5 z-30 flex h-13 w-13 items-center justify-center rounded-full border shadow-xl transition hover:scale-105 ${
          isSilver
            ? 'border-[#CBD5E1]/40 bg-[#10223B] text-[#E6EDF5] hover:bg-[#183254]'
            : 'border-[#D8A636]/50 bg-[#1A4533] text-[#F2CE6B] hover:bg-[#214F3D]'
        }`}
      >
        <WhatsAppMark className="h-6 w-6" />
      </a>

      {/* Scroll to Top */}
      {showTopBtn && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="Scroll to top"
          className={`fixed bottom-20 right-6 z-30 flex h-10 w-10 items-center justify-center rounded-full border shadow-md backdrop-blur-md transition ${
            isSilver
              ? 'border-[#CBD5E1]/35 bg-[#0A1628]/90 text-[#E6EDF5] hover:border-white'
              : 'border-[#D8A636]/40 bg-[#0F2D21]/90 text-[#F2CE6B] hover:border-[#D8A636]'
          }`}
        >
          <ArrowUp className="h-4 w-4" />
        </button>
      )}

      {/* Subtle Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className={`animate-toast-in fixed bottom-20 left-1/2 z-50 w-[min(92vw,380px)] -translate-x-1/2 rounded-full border px-5 py-2.5 text-center text-xs font-medium tracking-wide shadow-2xl sm:bottom-6 sm:w-auto ${
            isSilver
              ? 'border-[#CBD5E1]/30 bg-[#0A1628] text-white'
              : 'border-[#D8A636]/35 bg-[#0F2D21] text-[#F4F1EA]'
          }`}
        >
          {toast}
        </div>
      )}
    </div>
  );
}

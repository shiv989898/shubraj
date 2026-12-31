import { useState, useMemo, useRef, useEffect } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  ArrowUpRight,
  Send,
  ChevronDown,
  Check,
} from 'lucide-react';
import { WhatsAppMark } from '../components/BrandIcons';
import { BRAND, makeWhatsAppUrl } from '../data/siteData';

const INTEREST_OPTIONS = [
  'Bridal & 22K Gold Jewellery',
  'Certified Diamond Rings & Solitaires',
  'Antique Collection',
  'Sylvara By SRJ (Silver & Gifting)',
  'Bespoke / Custom Design',
  'Old Gold Exchange',
];

function getShowroomStatus() {
  const now = new Date();
  const ist = new Date(
    now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' })
  );
  const day = ist.getDay();
  const mins = ist.getHours() * 60 + ist.getMinutes();

  if (day === 0) {
    return mins >= 11 * 60 && mins < 19 * 60
      ? { open: true, text: 'Open Now · Until 7:00 PM IST' }
      : { open: false, text: 'Closed · Opens Monday 10:00 AM' };
  }
  return mins >= 10 * 60 && mins < 20 * 60 + 30
    ? { open: true, text: 'Open Now · Until 8:30 PM IST' }
    : {
        open: false,
        text:
          day === 6
            ? 'Closed · Opens Sunday 11:00 AM'
            : 'Closed · Opens Tomorrow 10:00 AM',
      };
}

export default function ContactPage() {
  const status = useMemo(() => getShowroomStatus(), []);
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    interest: 'Bridal & 22K Gold Jewellery',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [interestOpen, setInterestOpen] = useState(false);
  const interestRef = useRef(null);

  useEffect(() => {
    const onPointerDown = (e) => {
      if (interestRef.current && !interestRef.current.contains(e.target)) {
        setInterestOpen(false);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setInterestOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('pointerdown', onPointerDown);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const waFromForm = makeWhatsAppUrl(
    `Hello Shubhraj Jewels!\nName: ${form.name || 'Guest'}\nPhone: ${
      form.phone || '-'
    }\nInterested In: ${form.interest}\nMessage: ${
      form.message || 'I would like to schedule a showroom visit.'
    }`
  );

  return (
    <main className="animate-page-enter bg-[#0F2D21] text-[#F4EFE4]">
      <section className="relative overflow-hidden bg-emerald-velvet-radial px-6 py-20 text-center lg:px-8">
        <div className="deco-grid-gold pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative mx-auto max-w-2xl">
          <p className="eyebrow text-[#E4B94F]">Contact &amp; Showroom</p>
          <h1 className="mt-3 font-serif text-5xl font-normal text-white sm:text-6xl">
            Visit, Call, Or{' '}
            <em className="text-gold-gradient italic">Message Us</em>
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#DCE3DE]/80 sm:text-base">
            Reach out by phone, WhatsApp, or visit our Panchkula flagship showroom.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={BRAND.phoneHref}
              className="inline-flex items-center gap-2 rounded-sm bg-[#D8A636] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#0F2D21] transition hover:bg-[#F2CE6B]"
            >
              <Phone className="h-4 w-4" />
              Call Now
            </a>
            <a
              href={makeWhatsAppUrl('Hello Shubhraj Jewels! I would like to connect with your Panchkula showroom.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-[#D8A636]/45 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-white transition hover:border-[#D8A636] hover:text-[#F2CE6B]"
            >
              <WhatsAppMark className="h-4 w-4" />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="bg-[#FAF7F0] text-[#0F2D21]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-16 lg:grid-cols-12 lg:px-8 lg:py-24">
        <div className="space-y-5 lg:col-span-5">
          <div className="rounded-sm border border-[#D8A636]/25 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="eyebrow text-[#9E731A]">Showroom Status</p>
              <span
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
                  status.open
                    ? 'bg-emerald-50 text-emerald-800'
                    : 'bg-amber-50 text-amber-800'
                }`}
              >
                <span
                  className={`h-2 w-2 rounded-full ${
                    status.open ? 'bg-emerald-600' : 'bg-amber-500'
                  }`}
                />
                {status.open ? 'Open' : 'Closed'}
              </span>
            </div>
            <p className="mt-2 font-serif text-2xl text-[#0F2D21]">{status.text}</p>
          </div>

          <div className="rounded-sm border border-[#D8A636]/25 bg-white p-6 shadow-sm">
            <div className="flex items-start gap-3.5">
              <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#D8A636]" />
              <div>
                <p className="eyebrow text-[#9E731A]">Visit Our Showroom</p>
                <p className="mt-1 text-base font-medium text-[#0F2D21]">{BRAND.address}</p>
                <a
                  href={BRAND.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-[0.16em] text-[#9E731A] hover:text-[#0F2D21]"
                >
                  Open in Google Maps
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <a
              href={BRAND.phoneHref}
              className="rounded-sm border border-[#D8A636]/25 bg-white p-5 shadow-sm transition hover:border-[#D8A636]"
            >
              <Phone className="h-5 w-5 text-[#D8A636]" />
              <p className="eyebrow mt-3 text-[#9E731A]">Call Us</p>
              <p className="mt-1 text-sm font-semibold text-[#0F2D21]">{BRAND.phoneDisplay}</p>
            </a>
            <a
              href={makeWhatsAppUrl('Hello Shubhraj Jewels!')}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-sm border border-[#D8A636]/25 bg-white p-5 shadow-sm transition hover:border-[#D8A636]"
            >
              <WhatsAppMark className="h-5 w-5 text-[#D8A636]" />
              <p className="eyebrow mt-3 text-[#9E731A]">WhatsApp</p>
              <p className="mt-1 text-sm font-semibold text-[#0F2D21]">{BRAND.phoneDisplay}</p>
            </a>
          </div>

          <div className="rounded-sm border border-[#D8A636]/25 bg-white p-6 shadow-sm">
            <div className="flex items-start gap-3.5">
              <Clock className="mt-1 h-5 w-5 shrink-0 text-[#D8A636]" />
              <div>
                <p className="eyebrow text-[#9E731A]">Showroom Hours</p>
                <p className="mt-1 text-sm text-[#434D46]">{BRAND.hours.weekday}</p>
                <p className="mt-1 text-sm text-[#434D46]">{BRAND.hours.sunday}</p>
              </div>
            </div>
            <div className="mt-5 flex items-start gap-3.5 border-t border-[#0F2D21]/10 pt-4">
              <Mail className="mt-1 h-5 w-5 shrink-0 text-[#D8A636]" />
              <div>
                <p className="eyebrow text-[#9E731A]">Email</p>
                <a href={`mailto:${BRAND.email}`} className="mt-1 block text-sm font-medium text-[#0F2D21] hover:text-[#9E731A]">
                  {BRAND.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-sm border border-[#D8A636]/25 bg-white p-8 shadow-sm lg:col-span-7 lg:p-10">
          <p className="eyebrow text-[#9E731A]">Send An Enquiry</p>
          <h2 className="mt-2 font-serif text-4xl font-normal text-[#0F2D21]">
            Get In <em className="italic text-[#C19026]">Touch</em>
          </h2>
          <p className="mt-2 text-sm text-[#5A625C]">
            Fill in your details and we'll get back to you — or continue instantly on WhatsApp.
          </p>

          {submitted ? (
            <div className="mt-8 rounded-sm border border-[#D8A636]/35 bg-[#FAF7F0] p-8 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-[#0F2D21]" />
              <h3 className="mt-4 font-serif text-3xl text-[#0F2D21]">Enquiry Received</h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-[#525B55]">
                Thank you, {form.name || 'valued guest'}. For the fastest response from our Panchkula showroom team, send this enquiry straight to WhatsApp.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <a
                  href={waFromForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#0F2D21] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F1EA] hover:bg-[#1E4A38]"
                >
                  <WhatsAppMark className="h-4 w-4" />
                  Send via WhatsApp
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: '',
                      phone: '',
                      email: '',
                      interest: 'Bridal & 22K Gold Jewellery',
                      message: '',
                    });
                  }}
                  className="rounded-sm border border-[#0F2D21]/25 px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-[#0F2D21]"
                >
                  New Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3B443E]">
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-sm border border-[#0F2D21]/18 bg-[#FAF7F0] px-4 py-3 text-sm text-[#0F2D21] placeholder:text-[#7D857E] focus:border-[#D8A636] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3B443E]">
                    Phone Number *
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 98XXX XXXXX"
                    className="mt-2 w-full rounded-sm border border-[#0F2D21]/18 bg-[#FAF7F0] px-4 py-3 text-sm text-[#0F2D21] placeholder:text-[#7D857E] focus:border-[#D8A636] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-email" className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3B443E]">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-sm border border-[#0F2D21]/18 bg-[#FAF7F0] px-4 py-3 text-sm text-[#0F2D21] placeholder:text-[#7D857E] focus:border-[#D8A636] focus:outline-none"
                  />
                </div>
                <div ref={interestRef} className="relative">
                  <span
                    id="contact-interest-label"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3B443E]"
                  >
                    Interested In
                  </span>
                  <button
                    type="button"
                    aria-labelledby="contact-interest-label"
                    aria-haspopup="listbox"
                    aria-expanded={interestOpen}
                    onClick={() => setInterestOpen((o) => !o)}
                    className="mt-2 flex w-full items-center justify-between gap-2 rounded-sm border border-[#0F2D21]/18 bg-[#FAF7F0] px-4 py-3 text-left text-sm text-[#0F2D21] transition hover:border-[#D8A636] focus:border-[#D8A636] focus:outline-none"
                  >
                    <span className="truncate">{form.interest}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#5A625C] transition-transform duration-200 ${
                        interestOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {interestOpen && (
                    <ul
                      role="listbox"
                      aria-label="Interested in"
                      className="animate-page-enter absolute inset-x-0 top-[calc(100%+6px)] z-40 overflow-hidden rounded-sm border border-[#D8A636]/35 bg-[#FAF7F0] py-1 shadow-[0_18px_40px_-16px_rgba(15,45,33,0.35)]"
                    >
                      {INTEREST_OPTIONS.map((opt) => {
                        const selected = form.interest === opt;
                        return (
                          <li key={opt} role="option" aria-selected={selected}>
                            <button
                              type="button"
                              onClick={() => {
                                setForm({ ...form, interest: opt });
                                setInterestOpen(false);
                              }}
                              className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left text-sm transition ${
                                selected
                                  ? 'bg-[#0F2D21] text-[#F2CE6B]'
                                  : 'text-[#0F2D21] hover:bg-[#0F2D21]/8 hover:text-[#9E731A]'
                              }`}
                            >
                              <span>{opt}</span>
                              {selected && <Check className="h-3.5 w-3.5 shrink-0 text-[#D8A636]" />}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-[#3B443E]">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Tell us about the occasion, piece, or preferred visit time..."
                  className="mt-2 w-full rounded-sm border border-[#0F2D21]/18 bg-[#FAF7F0] px-4 py-3 text-sm text-[#0F2D21] placeholder:text-[#7D857E] focus:border-[#D8A636] focus:outline-none"
                />
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-sm bg-[#0F2D21] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F4F1EA] transition hover:bg-[#1E4A38]"
                >
                  <Send className="h-3.5 w-3.5" />
                  Send Enquiry
                </button>
                <a
                  href={waFromForm}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-sm border border-[#0F2D21]/25 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#0F2D21] transition hover:border-[#D8A636] hover:text-[#9E731A]"
                >
                  <WhatsAppMark className="h-4 w-4" />
                  Message on WhatsApp
                </a>
              </div>
            </form>
          )}
        </div>
      </div>
      </section>
    </main>
  );
}

import { useEffect, useState, type ReactNode } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUp, ExternalLink, Mail, MapPin, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { useAuth } from '../firebase/auth';
import { useSite } from '../firebase/useSite';
import { buildWhatsAppUrl, isMediaRef, sanitizeUrl } from '../utils/validation';
import { SafeImage } from './SafeImage';
import { CinematicIntro } from './CinematicIntro';

const PRIMARY_NAV = [
  { to: '/classes', label: 'Classes' },
  { to: '/routine', label: 'Routine' },
  { to: '/notices', label: 'Notices' },
  { to: '/materials', label: 'Materials' },
  { to: '/contact', label: 'Contact' },
];

const ALL_PAGES = [
  { to: '/', label: 'হোম (Home)' },
  { to: '/about', label: 'আমাদের সম্পর্কে (About)' },
  { to: '/classes', label: 'আমাদের শ্রেণি (Classes)' },
  { to: '/teachers', label: 'শিক্ষকমণ্ডলী (Teachers)' },
  { to: '/routine', label: 'ক্লাস রুটিন (Routine)' },
  { to: '/results', label: 'পরীক্ষা ও ফলাফল (Results)' },
  { to: '/notices', label: 'নোটিশ বোর্ড (Notices)' },
  { to: '/materials', label: 'স্টাডি ম্যাটেরিয়ালস (Materials)' },
  { to: '/gallery', label: 'গ্যালারি (Gallery)' },
  { to: '/admission', label: 'ভর্তি তথ্য (Admission)' },
  { to: '/contact', label: 'যোগাযোগ (Contact)' },
  { to: '/faq', label: 'সাধারণ প্রশ্ন (FAQ)' },
];

export function PublicLayout({ children }: { children: ReactNode }) {
  const { settings } = useSite();
  const { isAdmin, adminChecked } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const pageMeta: Record<string, { title: string; description: string }> = {
      '/': { title: 'Anuprerona Tutorial Homes | অনুপ্রেরণা টিউটোরিয়াল হোমস', description: 'ষষ্ঠ থেকে দশম শ্রেণির শিক্ষার্থীদের মানসম্মত শিক্ষা ও সঠিক দিকনির্দেশনার নির্ভরযোগ্য শিক্ষাঙ্গন।' },
      '/about': { title: 'আমাদের সম্পর্কে | Anuprerona Tutorial Homes', description: 'অনুপ্রেরণা টিউটোরিয়াল হোমসের পরিচিতি, লক্ষ্য, উদ্দেশ্য ও শিক্ষাদর্শন সম্পর্কে জানুন।' },
      '/classes': { title: 'শ্রেণিসমূহ | Anuprerona Tutorial Homes', description: 'ষষ্ঠ থেকে দশম শ্রেণির একাডেমিক তথ্য ও শ্রেণিভিত্তিক শিক্ষার বিবরণ দেখুন।' },
      '/teachers': { title: 'শিক্ষকমণ্ডলী | Anuprerona Tutorial Homes', description: 'অনুপ্রেরণা টিউটোরিয়াল হোমসের শিক্ষকমণ্ডলী ও তাঁদের পরিচিতি দেখুন।' },
      '/routine': { title: 'ক্লাস রুটিন | Anuprerona Tutorial Homes', description: 'শ্রেণিভিত্তিক সাপ্তাহিক ক্লাস রুটিন দেখুন, প্রিন্ট করুন অথবা PDF ডাউনলোড করুন।' },
      '/results': { title: 'পরীক্ষা ও ফলাফল | Anuprerona Tutorial Homes', description: 'পরীক্ষার ঘোষণা এবং অনুমোদিত পাবলিক ফলাফল নথি দেখুন।' },
      '/notices': { title: 'নোটিশ বোর্ড | Anuprerona Tutorial Homes', description: 'ভর্তি, পরীক্ষা, ক্লাস ও প্রতিষ্ঠানের সর্বশেষ বিজ্ঞপ্তি দেখুন।' },
      '/materials': { title: 'স্টাডি ম্যাটেরিয়ালস | Anuprerona Tutorial Homes', description: 'ষষ্ঠ থেকে দশম শ্রেণির প্রকাশিত নোট, সাজেশন ও শিক্ষাসামগ্রী খুঁজুন।' },
      '/gallery': { title: 'গ্যালারি | Anuprerona Tutorial Homes', description: 'অনুপ্রেরণা টিউটোরিয়াল হোমসের শিক্ষাকার্যক্রম ও আয়োজনের ছবিগুলো দেখুন।' },
      '/admission': { title: 'ভর্তি অনুসন্ধান | Anuprerona Tutorial Homes', description: 'অনুপ্রেরণা টিউটোরিয়াল হোমসে ভর্তি সংক্রান্ত তথ্য ও অনুসন্ধান পাঠান।' },
      '/contact': { title: 'যোগাযোগ | Anuprerona Tutorial Homes', description: 'অনুপ্রেরণা টিউটোরিয়াল হোমসের ঠিকানা ও যোগাযোগের তথ্য দেখুন।' },
      '/faq': { title: 'সাধারণ প্রশ্ন | Anuprerona Tutorial Homes', description: 'ভর্তি, ক্লাস ও শিক্ষা কার্যক্রম সম্পর্কে সাধারণ প্রশ্নের উত্তর দেখুন।' },
    };
    const meta = pageMeta[location.pathname] || {
      title: settings.englishName || 'Anuprerona Tutorial Homes',
      description: 'অনুপ্রেরণা টিউটোরিয়াল হোমসের অফিসিয়াল ওয়েবসাইট।',
    };
    document.title = meta.title;
    const setMeta = (selector: string, key: string, value: string) => {
      let element = document.head.querySelector<HTMLMetaElement>(selector);
      if (!element) {
        element = document.createElement('meta');
        const [attribute, content] = key.split('=');
        element.setAttribute(attribute, content);
        document.head.appendChild(element);
      }
      element.setAttribute('content', value);
    };
    setMeta('meta[name="description"]', 'name=description', meta.description);
    setMeta('meta[property="og:title"]', 'property=og:title', meta.title);
    setMeta('meta[property="og:description"]', 'property=og:description', meta.description);
    setMeta('meta[property="og:url"]', 'property=og:url', new URL(location.pathname, window.location.origin).toString());
    setMeta('meta[name="twitter:title"]', 'name=twitter:title', meta.title);
    setMeta('meta[name="twitter:description"]', 'name=twitter:description', meta.description);
    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = new URL(location.pathname, window.location.origin).toString();
  }, [location.pathname, settings.englishName]);

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const waUrl = buildWhatsAppUrl(
    settings.whatsapp,
    'আসসালামু আলাইকুম, অনুপ্রেরণা টিউটোরিয়াল হোমস সম্পর্কে জানতে চাই।'
  );
  const fbUrl = sanitizeUrl(settings.facebookUrl);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7FAFE] text-[#102A56]">
      <CinematicIntro logoUrl={settings.logoUrl} brandName={settings.englishName} />

      {/* Sticky Single-Row 3-Zone Header */}
      <header className="no-print sticky top-0 z-40 h-[68px] bg-white/95 backdrop-blur-xl border-b border-[#102A56]/[0.07] shadow-[0_4px_24px_rgba(11,29,58,0.045)]">
        <div className="mx-auto flex h-full max-w-6xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <Link
            to="/"
            className="font-en text-lg font-bold tracking-tight text-[#0B1D3A] whitespace-nowrap shrink-0 flex items-center gap-2.5"
          >
            {settings.logoUrl && (isMediaRef(settings.logoUrl) || sanitizeUrl(settings.logoUrl)) ? (
              <div className="h-10 w-10 rounded-full overflow-hidden shrink-0 ring-1 ring-[#102A56]/15 bg-white">
                <SafeImage
                  src={settings.logoUrl}
                  alt={settings.englishName}
                  className="h-10 w-10 object-contain"
                />
              </div>
            ) : (
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#102A56] text-white text-sm font-bold shrink-0 shadow-sm"
              >
                অ
              </span>
            )}
            <span>Anuprerona</span>
          </Link>

          {/* Zone 2: 5 Single-Line Nav Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#102A56]/75"
          >
            {PRIMARY_NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `font-en whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1D3A] relative py-1 ${
                    isActive
                      ? 'text-[#0B1D3A] font-semibold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-[#42B9F5]'
                      : ''
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Zone 3: 1 Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              to="/admission"
              className="hidden sm:inline-flex font-en items-center justify-center rounded-xl bg-[#102A56] px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:shadow-md hover:bg-[#0B1D3A] transition-colors whitespace-nowrap shrink-0"
            >
              Admission
            </Link>
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="inline-flex md:hidden items-center justify-center rounded-lg p-2 text-[#102A56] hover:bg-[#EAF6FF] transition-colors cursor-pointer"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          className="no-print fixed inset-0 top-[68px] z-30 bg-[#0B1D3A]/40 md:hidden"
          onClick={() => setMenuOpen(false)}
        >
          <nav
            aria-label="Mobile navigation"
            className="bg-white border-b border-[#102A56]/10 px-4 py-5 shadow-2xl rounded-b-3xl max-h-[calc(100vh-4rem)] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <ul className="space-y-1">
              {ALL_PAGES.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      `block rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                        isActive
                          ? 'bg-[#EAF6FF] text-[#0B1D3A] font-semibold'
                          : 'text-[#102A56]/80 hover:bg-[#F7FAFE]'
                      }`
                    }
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-4 border-t border-[#102A56]/10 flex flex-col gap-2">
              <Link
                to="/admission"
                className="w-full text-center rounded-lg bg-[#102A56] px-4 py-2.5 text-sm font-medium text-white"
              >
                ভর্তি অনুসন্ধান (Admission Inquiry)
              </Link>
              {adminChecked && isAdmin && (
                <Link
                  to="/admin"
                  className="w-full text-center rounded-lg border border-[#102A56]/15 px-4 py-2.5 text-sm font-medium text-[#102A56]"
                >
                  অ্যাডমিন পোর্টাল
                </Link>
              )}
            </div>
          </nav>
        </div>
      )}

      {/* Main Content */}
      <main key={location.pathname} className="anu-page-transition flex-1">{children}</main>

      {/* Footer */}
      <footer className="no-print bg-[#0B1D3A] text-white mt-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <p className="text-xl font-bold text-white">{settings.institutionName}</p>
              <p className="font-en text-sm text-[#42B9F5] mt-1">{settings.englishName}</p>
              <p className="mt-4 text-sm text-white/75 leading-relaxed max-w-md">
                {settings.footerText}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#42B9F5] px-4 py-2 text-xs font-semibold text-[#0B1D3A] hover:bg-[#6bc9f8] transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
                {fbUrl && (
                  <a
                    href={fbUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-white/20 px-4 py-2 text-xs font-medium text-white hover:bg-white/10 transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    Facebook Page
                  </a>
                )}
              </div>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-en text-xs font-semibold text-[#42B9F5] tracking-wider">
                Academics
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li><Link to="/classes" className="hover:text-white transition-colors">Our Classes</Link></li>
                <li><Link to="/teachers" className="hover:text-white transition-colors">Our Teachers</Link></li>
                <li><Link to="/routine" className="hover:text-white transition-colors">Class Routine</Link></li>
                <li><Link to="/results" className="hover:text-white transition-colors">Exam & Results</Link></li>
                <li><Link to="/materials" className="hover:text-white transition-colors">Study Materials</Link></li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <h3 className="font-en text-xs font-semibold text-[#42B9F5] tracking-wider">
                Institution
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-white/75">
                <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
                <li><Link to="/notices" className="hover:text-white transition-colors">Notice Board</Link></li>
                <li><Link to="/gallery" className="hover:text-white transition-colors">Gallery</Link></li>
                <li><Link to="/admission" className="hover:text-white transition-colors">Admission</Link></li>
                <li><Link to="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <h3 className="font-en text-xs font-semibold text-[#42B9F5] tracking-wider">
                Contact
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-white/80">
                <li className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 mt-0.5 shrink-0 text-[#42B9F5]" aria-hidden="true" />
                  <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`} className="font-en hover:text-white tabular-nums">
                    {settings.phone}
                  </a>
                </li>
                <li className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[#42B9F5]" aria-hidden="true" />
                  <span className="leading-snug">{settings.address}</span>
                </li>
                {settings.email && (
                  <li className="flex items-start gap-2.5">
                    <Mail className="h-4 w-4 mt-0.5 shrink-0 text-[#42B9F5]" aria-hidden="true" />
                    <a href={`mailto:${settings.email}`} className="font-en hover:text-white break-all">
                      {settings.email}
                    </a>
                  </li>
                )}
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/60">
            <p className="font-en">
              © {new Date().getFullYear()} {settings.englishName}. All rights reserved.
            </p>
            <div className="flex items-center gap-5">
              <Link to="/contact" className="hover:text-white transition-colors">Contact</Link>
              {adminChecked && isAdmin && (
                <Link to="/admin" className="hover:text-white transition-colors">Admin Dashboard</Link>
              )}
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp & Back-to-Top */}
      <div className="no-print fixed bottom-5 right-5 z-30 flex flex-col items-end gap-2.5">
        {showTop && (
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#102A56] shadow-lg border border-[#102A56]/10 hover:bg-[#EAF6FF] transition-colors cursor-pointer"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        )}
        <a
          href={waUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#102A56] text-[#42B9F5] shadow-[0_12px_30px_rgba(11,29,58,0.24)] border border-[#42B9F5]/30 hover:bg-[#0B1D3A] transition-colors"
        >
          <MessageCircle className="h-6 w-6" />
        </a>
      </div>
    </div>
  );
}

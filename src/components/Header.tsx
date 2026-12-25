import { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BUSINESS, NAV_ITEMS } from '../data/siteData';
import { TeksakaLogo } from './TeksakaLogo';

interface HeaderProps {
  onOpenRegistration: () => void;
}

export function Header({ onOpenRegistration }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
          scrolled || mobileMenuOpen
            ? 'bg-[#0A0B0C]/92 backdrop-blur-md border-b border-white/10'
            : 'bg-gradient-to-b from-[#0A0B0C]/85 via-[#0A0B0C]/45 to-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 h-14 md:h-[72px] flex items-center justify-between gap-8">
          {/* Zone 1: Brand wordmark */}
          <a
            href="#pradzia"
            onClick={() => setMobileMenuOpen(false)}
            className="whitespace-nowrap shrink-0 py-1"
            aria-label="TEKSAKA – į pradžią"
          >
            <TeksakaLogo />
          </a>

          {/* Zone 2: Primary navigation links */}
          <nav
            className="hidden lg:flex items-center gap-7"
            aria-label="Pagrindinė navigacija"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative text-sm font-medium text-[#D0D6DC] hover:text-[#F5F7F8] transition-colors duration-150 whitespace-nowrap shrink-0 py-1 after:absolute after:left-0 after:right-0 after:bottom-0 after:h-[1.5px] after:bg-[#B8F500] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-200 after:origin-left"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single primary action + mobile drawer trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRegistration();
              }}
              className="hidden lg:inline-flex items-center justify-center px-5 py-2.5 bg-[#B8F500] hover:bg-[#CAFF2E] text-[#0A0B0C] text-sm font-semibold tracking-[0.01em] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Registruotis
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              aria-label={mobileMenuOpen ? 'Uždaryti meniu' : 'Atidaryti meniu'}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 text-[#F5F7F8] hover:text-[#B8F500] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" strokeWidth={1.75} />
              ) : (
                <Menu className="w-6 h-6" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen navigation drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden fixed inset-0 top-14 z-30 bg-[#0A0B0C] flex flex-col justify-between px-6 py-8 overflow-y-auto"
        >
          <nav
            className="flex flex-col divide-y divide-white/10"
            aria-label="Mobilioji navigacija"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-4 text-xl font-medium text-[#F5F7F8] hover:text-[#B8F500] transition-colors"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-8 pb-16 space-y-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenRegistration();
              }}
              className="w-full py-3.5 px-6 bg-[#B8F500] hover:bg-[#CAFF2E] text-[#0A0B0C] text-base font-semibold transition-colors cursor-pointer"
            >
              Registruotis vizitui
            </button>
            <a
              href={BUSINESS.phoneHref}
              className="w-full inline-flex items-center justify-center gap-2.5 py-3.5 px-6 border border-white/20 text-[#F5F7F8] text-base font-medium hover:border-white/40 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#B8F500]" strokeWidth={1.75} />
              <span className="tabular-nums">{BUSINESS.phoneDisplay}</span>
            </a>
            <p className="text-sm text-[#9EA7B0] pt-2">
              {BUSINESS.address} · {BUSINESS.hoursShort}
            </p>
          </div>
        </div>
      )}
    </>
  );
}

import { BUSINESS, NAV_ITEMS } from '../data/siteData';
import { TeksakaLogo } from './TeksakaLogo';

interface FooterProps {
  onOpenRegistration: () => void;
}

export function Footer({ onOpenRegistration }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#070809] border-t border-white/10 pb-20 md:pb-0">
      <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/[0.08]">
          {/* Brand */}
          <div className="md:col-span-5 space-y-4">
            <a href="#pradzia" aria-label="TEKSAKA – į pradžią">
              <TeksakaLogo />
            </a>
            <p className="text-sm leading-relaxed text-[#9EA7B0] max-w-[38ch]">
              Autoservisas Kaune. Visų markių automobilių priežiūra,
              diagnostika ir remontas su ypatinga patirtimi švediškų automobilių
              srityje.
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8C96A0]">
              Navigacija
            </p>
            <nav className="flex flex-col gap-2.5" aria-label="Poraštės navigacija">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-sm text-[#CFD5DB] hover:text-[#B8F500] transition-colors w-fit"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={onOpenRegistration}
                className="text-sm text-[#B8F500] hover:underline w-fit cursor-pointer text-left"
              >
                Registruotis
              </button>
            </nav>
          </div>

          {/* Contacts */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-semibold tracking-[0.12em] uppercase text-[#8C96A0]">
              Kontaktai
            </p>
            <div className="space-y-2 text-sm text-[#CFD5DB]">
              <p>{BUSINESS.address}</p>
              <p>
                <a
                  href={BUSINESS.phoneHref}
                  className="hover:text-[#B8F500] transition-colors tabular-nums"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </p>
              <p className="text-[#9EA7B0] tabular-nums">{BUSINESS.hoursShort}</p>
            </div>
          </div>
        </div>

        <div className="pt-7 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs text-[#7E8791]">
          <p className="tabular-nums">
            © {year} {BUSINESS.name}. Visos teisės saugomos.
          </p>
          <p>
            Svetainės peržiūroje naudojamos ilustracinės nuotraukos ir
            preliminarūs paslaugų aprašymai.
          </p>
        </div>
      </div>
    </footer>
  );
}

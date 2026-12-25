import { ArrowRight, Clock, MapPin, Phone } from 'lucide-react';
import { BUSINESS, IMAGES } from '../data/siteData';

interface HeroProps {
  onOpenRegistration: () => void;
}

export function Hero({ onOpenRegistration }: HeroProps) {
  return (
    <section
      id="pradzia"
      className="relative min-h-[100svh] lg:min-h-[820px] flex flex-col justify-between bg-[#0A0B0C] overflow-hidden"
    >
      {/* Full-bleed background photography */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.heroWorkshop}
          alt="Ilustracinė nuotrauka: modernus autoservisas su švedišku automobiliu ant hidraulinio keltuvo"
          loading="eager"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center lg:object-[62%_center]"
        />
        {/* Measured contrast scrims for crisp white headline legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0A0B0C]/92 via-[#0A0B0C]/72 to-[#0A0B0C]/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0A0B0C] via-[#0A0B0C]/20 to-[#0A0B0C]/55"
        />
      </div>

      {/* Main hero content */}
      <div className="relative z-10 flex-1 flex items-center pt-24 pb-12 md:pt-32 md:pb-16">
        <div className="w-full max-w-[1280px] mx-auto px-5 md:px-8">
          <div className="max-w-2xl">
            <p className="text-xs md:text-[13px] font-semibold tracking-[0.14em] uppercase text-[#B8F500] mb-5">
              PATIKIMAS AUTOSERVISAS KAUNE
            </p>

            <h1 className="text-[clamp(2.25rem,5vw,4.1rem)] font-bold leading-[1.06] tracking-[-0.02em] text-[#F5F7F8] mb-6">
              Jūsų automobilis patikimose rankose.
            </h1>

            <p className="text-base md:text-lg leading-relaxed text-[#CFD5DB] max-w-[58ch] mb-9">
              Automobilių diagnostika, remontas ir techninė priežiūra Kaune.
              Profesionalus požiūris į kiekvieną automobilį.
            </p>

            <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 sm:gap-4">
              <button
                type="button"
                onClick={onOpenRegistration}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#B8F500] hover:bg-[#CAFF2E] text-[#0A0B0C] text-[15px] font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer min-h-[48px]"
              >
                <span>Registruotis vizitui</span>
                <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} />
              </button>

              <a
                href={BUSINESS.phoneHref}
                className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#0A0B0C]/65 hover:bg-[#14171A] border border-white/25 hover:border-white/45 text-[#F5F7F8] text-[15px] font-medium backdrop-blur-sm transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[48px]"
              >
                <Phone className="w-4 h-4 text-[#B8F500] shrink-0" strokeWidth={1.75} />
                <span className="tabular-nums">Skambinti {BUSINESS.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Grounded bottom location & hours strip */}
      <div className="relative z-10 border-t border-white/10 bg-[#0A0B0C]/60 backdrop-blur-sm">
        <div className="max-w-[1280px] mx-auto px-5 md:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 text-sm text-[#CFD5DB]">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <span className="inline-flex items-center gap-2 whitespace-nowrap">
              <MapPin className="w-4 h-4 text-[#B8F500] shrink-0" strokeWidth={1.75} />
              <span>{BUSINESS.address}</span>
            </span>
            <span className="hidden sm:inline text-white/20" aria-hidden="true">
              ·
            </span>
            <span className="inline-flex items-center gap-2 whitespace-nowrap tabular-nums">
              <Clock className="w-4 h-4 text-[#B8F500] shrink-0" strokeWidth={1.75} />
              <span>{BUSINESS.hoursShort}</span>
            </span>
          </div>

          <span className="text-[11px] tracking-[0.02em] text-[#9EA7B0]/85 whitespace-nowrap">
            Ilustracinė dirbtuvių nuotrauka (demo peržiūra)
          </span>
        </div>
      </div>
    </section>
  );
}

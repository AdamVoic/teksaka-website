import { Clock, MapPin, Phone } from 'lucide-react';
import { BUSINESS } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';
import { RegistrationForm } from './RegistrationForm';

interface RegistrationSectionProps {
  selectedService?: string;
}

export function RegistrationSection({
  selectedService = '',
}: RegistrationSectionProps) {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="registracija"
      className="py-20 md:py-28 bg-[#0A0B0C] border-t border-white/[0.06]"
    >
      <div
        ref={ref}
        className={`max-w-[1280px] mx-auto px-5 md:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left guidance */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B8F500] mb-3">
                Vizito planavimas
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-bold tracking-[-0.02em] leading-[1.1] text-[#F5F7F8] mb-5">
                Registruokitės vizitui
              </h2>
              <p className="text-[15px] md:text-base leading-relaxed text-[#A7B0B9] max-w-[46ch]">
                Užpildykite automobilio ir pageidaujamos paslaugos informaciją,
                kad galėtumėte patogiai pasiruošti pokalbiui su serviso
                specialistais. Greičiausiai laiką suderinsite paskambinę darbo
                valandomis.
              </p>
            </div>

            <div className="pt-6 border-t border-white/10 space-y-4 text-sm text-[#CFD5DB]">
              <a
                href={BUSINESS.phoneHref}
                className="flex items-center gap-3 hover:text-[#B8F500] transition-colors group"
              >
                <Phone
                  className="w-4 h-4 text-[#B8F500] shrink-0"
                  strokeWidth={1.8}
                />
                <span className="font-medium tabular-nums">
                  {BUSINESS.phoneDisplay}
                </span>
              </a>
              <div className="flex items-center gap-3">
                <MapPin
                  className="w-4 h-4 text-[#B8F500] shrink-0"
                  strokeWidth={1.8}
                />
                <span>{BUSINESS.address}</span>
              </div>
              <div className="flex items-center gap-3">
                <Clock
                  className="w-4 h-4 text-[#B8F500] shrink-0"
                  strokeWidth={1.8}
                />
                <span className="tabular-nums">{BUSINESS.hoursShort}</span>
              </div>
            </div>
          </div>

          {/* Right form panel */}
          <div className="lg:col-span-7 bg-[#121518] border border-white/10 p-6 md:p-8 lg:p-10">
            <RegistrationForm initialService={selectedService} />
          </div>
        </div>
      </div>
    </section>
  );
}

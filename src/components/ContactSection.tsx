import { Clock, MapPin, Navigation, Phone } from 'lucide-react';
import { BUSINESS } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';

export function ContactSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="kontaktai"
      className="py-20 md:py-28 bg-[#101214] border-t border-white/[0.06]"
    >
      <div
        ref={ref}
        className={`max-w-[1280px] mx-auto px-5 md:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-xl mb-12 md:mb-14">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B8F500] mb-3">
            Kur mus rasti
          </p>
          <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-bold tracking-[-0.02em] leading-[1.1] text-[#F5F7F8]">
            Kontaktai
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Info card */}
          <div className="lg:col-span-5 bg-[#14171A] border border-white/10 p-7 md:p-9 flex flex-col justify-between gap-8">
            <div className="space-y-7">
              <div>
                <p
                  className="text-2xl font-bold tracking-[0.04em] text-[#F5F7F8] mb-1"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  {BUSINESS.name}
                </p>
                <p className="text-sm text-[#9EA7B0]">{BUSINESS.type} Kaune</p>
              </div>

              <div className="space-y-5 border-t border-white/10 pt-6">
                <div className="flex items-start gap-3.5">
                  <MapPin
                    className="w-5 h-5 text-[#B8F500] shrink-0 mt-0.5"
                    strokeWidth={1.7}
                  />
                  <div>
                    <p className="text-xs text-[#8C96A0] mb-0.5">Adresas</p>
                    <p className="text-base font-medium text-[#F5F7F8]">
                      {BUSINESS.address}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone
                    className="w-5 h-5 text-[#B8F500] shrink-0 mt-0.5"
                    strokeWidth={1.7}
                  />
                  <div>
                    <p className="text-xs text-[#8C96A0] mb-0.5">Telefonas</p>
                    <a
                      href={BUSINESS.phoneHref}
                      className="text-base font-medium text-[#F5F7F8] hover:text-[#B8F500] transition-colors tabular-nums"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock
                    className="w-5 h-5 text-[#B8F500] shrink-0 mt-0.5"
                    strokeWidth={1.7}
                  />
                  <div>
                    <p className="text-xs text-[#8C96A0] mb-0.5">Darbo laikas</p>
                    <p className="text-base font-medium text-[#F5F7F8] tabular-nums">
                      {BUSINESS.hoursShort}
                    </p>
                    <p className="text-sm text-[#9EA7B0] mt-0.5">
                      {BUSINESS.weekendNote}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-3">
              <a
                href={BUSINESS.phoneHref}
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#B8F500] hover:bg-[#CAFF2E] text-[#0A0B0C] text-[15px] font-semibold transition-colors whitespace-nowrap min-h-[48px]"
              >
                <Phone className="w-4 h-4 shrink-0" strokeWidth={2} />
                <span className="tabular-nums">Skambinti</span>
              </a>

              <a
                href={BUSINESS.googleDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#0A0B0C] hover:bg-[#1A1E22] border border-white/20 hover:border-white/40 text-[#F5F7F8] text-[15px] font-medium transition-colors whitespace-nowrap min-h-[48px]"
              >
                <Navigation
                  className="w-4 h-4 text-[#B8F500] shrink-0"
                  strokeWidth={1.8}
                />
                <span>Maršrutas žemėlapyje</span>
              </a>
            </div>
          </div>

          {/* Embedded Google Map */}
          <div className="lg:col-span-7 min-h-[340px] lg:min-h-[460px] bg-[#0A0B0C] border border-white/10 relative overflow-hidden">
            <iframe
              title="TEKSAKA autoserviso vieta – Partizanų g. 27, Kaunas"
              src={BUSINESS.googleMapEmbedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full min-h-[340px] border-0 grayscale contrast-[1.08] brightness-[0.86] invert-[0.9] hue-rotate-180"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

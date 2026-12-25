import { BUSINESS, IMAGES } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';
import { SafeImage } from './SafeImage';

export function AboutSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="apie-mus"
      className="py-20 md:py-28 bg-[#101214] border-t border-white/[0.06]"
    >
      <div
        ref={ref}
        className={`max-w-[1280px] mx-auto px-5 md:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left: Large workshop photograph */}
          <div className="lg:col-span-6">
            <SafeImage
              src={IMAGES.aboutWorkshop}
              alt="Ilustracinė nuotrauka: šviesi ir tvarkinga automobilių serviso darbo vieta"
              containerClassName="w-full h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[460px] border border-white/[0.08]"
              showIllustrativeLabel
            />
          </div>

          {/* Right: Editorial copy */}
          <div className="lg:col-span-6 flex flex-col justify-between py-1">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B8F500] mb-3">
                Apie servisą
              </p>
              <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-bold tracking-[-0.02em] leading-[1.1] text-[#F5F7F8] mb-7">
                Apie TEKSAKA
              </h2>

              <p className="text-lg md:text-[20px] leading-[1.6] text-[#E6EBEF] max-w-[52ch] mb-6">
                TEKSAKA – automobilių servisas Kaune, atliekantis įvairių markių
                automobilių priežiūros ir remonto darbus. Ypatingą dėmesį
                skiriame tiksliam gedimų nustatymui ir aiškiam bendravimui su
                klientais.
              </p>

              <p className="text-[15px] leading-relaxed text-[#A7B0B9] max-w-[56ch]">
                Aptarnaujame įvairių gamintojų automobilius, o dirbdami su
                švediškais automobiliais remiamės sukaupta praktine patirtimi.
                Kiekvienas vizitas pradedamas nuo nuoseklios apžiūros ir aiškaus
                sprendimo aptarimo su savininku.
              </p>
            </div>

            {/* Clean unboxed verified business summary strip */}
            <dl className="mt-10 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <dt className="text-xs tracking-[0.04em] text-[#8C96A0] mb-1">
                  Adresas
                </dt>
                <dd className="text-[15px] font-medium text-[#F5F7F8]">
                  {BUSINESS.streetAddress}
                </dd>
                <dd className="text-sm text-[#9EA7B0]">{BUSINESS.city}</dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.04em] text-[#8C96A0] mb-1">
                  Darbo laikas
                </dt>
                <dd className="text-[15px] font-medium text-[#F5F7F8] tabular-nums">
                  {BUSINESS.hoursShort}
                </dd>
                <dd className="text-sm text-[#9EA7B0]">Savaitgaliais nedirbame</dd>
              </div>
              <div>
                <dt className="text-xs tracking-[0.04em] text-[#8C96A0] mb-1">
                  Telefonas
                </dt>
                <dd>
                  <a
                    href={BUSINESS.phoneHref}
                    className="text-[15px] font-medium text-[#F5F7F8] hover:text-[#B8F500] transition-colors tabular-nums"
                  >
                    {BUSINESS.phoneDisplay}
                  </a>
                </dd>
                <dd className="text-sm text-[#9EA7B0]">Registracija ir patarimai</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

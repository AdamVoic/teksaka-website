import { ExternalLink, MessageSquareText } from 'lucide-react';
import { BUSINESS } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';

export function ReviewsSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="atsiliepimai"
      className="py-20 md:py-28 bg-[#101214] border-t border-white/[0.06]"
    >
      <div
        ref={ref}
        className={`max-w-[1280px] mx-auto px-5 md:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="border border-white/10 bg-[#14171A] p-8 md:p-12 lg:p-14 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-8 lg:gap-12">
          <div className="max-w-2xl space-y-4">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B8F500]">
              Google atsiliepimų integracija
            </p>
            <h2 className="text-[clamp(1.75rem,3vw,2.5rem)] font-bold tracking-[-0.02em] leading-[1.12] text-[#F5F7F8]">
              Klientų atsiliepimai
            </h2>
            <p className="text-[15px] md:text-base leading-relaxed text-[#A7B0B9]">
              Šioje skiltyje numatyta tiesioginė Google atsiliepimų integracija.
              Tikri klientų vertinimai ir komentarai bus rodomi tik prijungus
              patvirtintą TEKSAKA profilį Google Maps – šioje peržiūroje
              atsiliepimai nėra sukurti ar imituojami.
            </p>
            <p className="text-sm text-[#8C96A0] inline-flex items-center gap-2 pt-1">
              <MessageSquareText
                className="w-4 h-4 text-[#B8F500] shrink-0"
                strokeWidth={1.75}
              />
              <span>
                Naujausius viešus įrašus galite peržiūrėti tiesiogiai Google
                žemėlapiuose.
              </span>
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={BUSINESS.googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#0A0B0C] hover:bg-[#1A1E22] border border-white/25 hover:border-[#B8F500] text-[#F5F7F8] text-[15px] font-semibold transition-colors duration-150 whitespace-nowrap min-h-[48px] w-full sm:w-auto"
            >
              <span>Skaityti atsiliepimus Google</span>
              <ExternalLink
                className="w-4 h-4 text-[#B8F500] shrink-0"
                strokeWidth={1.85}
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

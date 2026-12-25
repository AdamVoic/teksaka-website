import { useEffect } from 'react';
import { ArrowRight, Check, Phone, X } from 'lucide-react';
import { BUSINESS, type ServiceItem } from '../data/siteData';
import { SafeImage } from './SafeImage';
import { ServiceVisual } from './ServiceVisual';

interface ServiceDetailModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onBookService: (serviceTitle: string) => void;
}

export function ServiceDetailModal({
  service,
  onClose,
  onBookService,
}: ServiceDetailModalProps) {
  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6 bg-[#0A0B0C]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-[#121518] border border-white/15 text-[#F5F7F8]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Uždaryti paslaugos langą"
          className="absolute top-3 right-3 z-20 inline-flex items-center justify-center w-10 h-10 bg-[#0A0B0C]/80 hover:bg-[#0A0B0C] text-[#F5F7F8] hover:text-[#B8F500] border border-white/15 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" strokeWidth={1.75} />
        </button>

        {/* Top media */}
        <div className="relative h-52 sm:h-64 w-full border-b border-white/10">
          {service.visualType === 'photo' && service.image ? (
            <SafeImage
              src={service.image}
              alt={service.imageAlt ?? service.title}
              containerClassName="w-full h-full"
              showIllustrativeLabel
            />
          ) : (
            <ServiceVisual
              variant={
                service.visualType === 'maintenance-svg'
                  ? 'maintenance-svg'
                  : 'chassis-svg'
              }
            />
          )}
        </div>

        {/* Details */}
        <div className="p-6 md:p-8 space-y-6">
          <div>
            <p className="text-xs tracking-[0.06em] text-[#9EA7B0] mb-2 tabular-nums">
              {service.index}. Paslauga · Preliminarus turinys suderinimui
            </p>
            <h2
              id="service-modal-title"
              className="text-2xl md:text-3xl font-bold tracking-[-0.02em] text-[#F5F7F8]"
            >
              {service.title}
            </h2>
          </div>

          <p className="text-[15px] leading-relaxed text-[#CFD5DB]">
            {service.fullDescription}
          </p>

          <div className="pt-2">
            <h3 className="text-sm font-semibold text-[#F5F7F8] mb-3.5">
              Galimi darbai ir patikros etapai
            </h3>
            <ul className="space-y-2.5">
              {service.proposedScope.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-[15px] text-[#B8C0C8]"
                >
                  <Check
                    className="w-4 h-4 text-[#B8F500] shrink-0 mt-1"
                    strokeWidth={2.2}
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <p className="text-xs leading-relaxed text-[#8C96A0] pt-2 border-t border-white/10">
            Tiksli darbų apimtis, laikas ir kaina aptariami individualiai po
            automobilio apžiūros arba susisiekus telefonu.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={() => onBookService(service.title)}
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#B8F500] hover:bg-[#CAFF2E] text-[#0A0B0C] text-[15px] font-semibold transition-colors cursor-pointer min-h-[48px]"
            >
              <span>Registruotis šiai paslaugai</span>
              <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} />
            </button>

            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 border border-white/20 hover:border-white/40 text-[#F5F7F8] text-[15px] font-medium transition-colors whitespace-nowrap min-h-[48px]"
            >
              <Phone className="w-4 h-4 text-[#B8F500] shrink-0" strokeWidth={1.75} />
              <span className="tabular-nums">{BUSINESS.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

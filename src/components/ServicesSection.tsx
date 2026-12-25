import {
  ArrowUpRight,
  ClipboardCheck,
  Cpu,
  Disc,
  Droplet,
  Gauge,
  GitBranch,
} from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';
import { SafeImage } from './SafeImage';
import { ServiceVisual } from './ServiceVisual';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

function ServiceIcon({ iconKey }: { iconKey: ServiceItem['iconKey'] }) {
  const props = { className: 'w-5 h-5 text-[#B8F500]', strokeWidth: 1.65 };
  switch (iconKey) {
    case 'cpu':
      return <Cpu {...props} />;
    case 'gauge':
      return <Gauge {...props} />;
    case 'clipboard':
      return <ClipboardCheck {...props} />;
    case 'droplet':
      return <Droplet {...props} />;
    case 'git-branch':
      return <GitBranch {...props} />;
    case 'disc':
      return <Disc {...props} />;
  }
}

// Alternating European editorial spans across 3 rows (12 columns total per row)
const CARD_SPAN_CLASSES = [
  'lg:col-span-7',
  'lg:col-span-5',
  'lg:col-span-5',
  'lg:col-span-7',
  'lg:col-span-7',
  'lg:col-span-5',
];

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="paslaugos"
      className="py-20 md:py-28 bg-[#0A0B0C] border-t border-white/[0.06]"
    >
      <div
        ref={ref}
        className={`max-w-[1280px] mx-auto px-5 md:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12 md:mb-14">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B8F500] mb-3">
              Serviso veiklos sritys
            </p>
            <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-bold tracking-[-0.02em] leading-[1.1] text-[#F5F7F8]">
              Mūsų paslaugos
            </h2>
          </div>

          <p className="text-sm text-[#9EA7B0] max-w-[46ch] leading-relaxed">
            Pasirinkite dominančią sritį ir peržiūrėkite išsamesnį aprašymą.
            Žemiau pateikti paslaugų tekstai yra preliminarus turinio pasiūlymas,
            skirtas suderinti su serviso savininku.
          </p>
        </div>

        {/* Asymmetric editorial grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5 md:gap-6">
          {SERVICES.map((service, idx) => (
            <button
              key={service.id}
              type="button"
              onClick={() => onSelectService(service)}
              className={`group text-left bg-[#121518] border border-white/[0.09] hover:border-[#B8F500]/55 transition-colors duration-200 flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-[#B8F500] ${
                CARD_SPAN_CLASSES[idx] ?? 'lg:col-span-6'
              }`}
            >
              {/* Visual header */}
              <div className="relative w-full aspect-[16/10] lg:aspect-auto lg:h-[260px] overflow-hidden border-b border-white/[0.07]">
                {service.visualType === 'photo' && service.image ? (
                  <SafeImage
                    src={service.image}
                    alt={service.imageAlt ?? service.title}
                    containerClassName="w-full h-full"
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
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

              {/* Card body */}
              <div className="flex-1 flex flex-col justify-between p-6 md:p-7">
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="text-xs font-medium tracking-[0.06em] text-[#9EA7B0] tabular-nums">
                      {service.index}. Paslauga
                    </span>
                    <ServiceIcon iconKey={service.iconKey} />
                  </div>

                  <h3 className="text-xl md:text-[22px] font-semibold tracking-[-0.015em] text-[#F5F7F8] group-hover:text-[#B8F500] transition-colors duration-150 mb-2.5">
                    {service.title}
                  </h3>

                  <p className="text-[15px] leading-relaxed text-[#A7B0B9] max-w-[56ch]">
                    {service.shortDescription}
                  </p>
                </div>

                <div className="mt-7 pt-4 border-t border-white/[0.07] flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#F5F7F8] group-hover:text-[#B8F500] transition-colors duration-150">
                    Daugiau
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-[#9EA7B0] group-hover:text-[#B8F500] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-150"
                    strokeWidth={2}
                  />
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

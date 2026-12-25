import { CarFront, MessageSquare, ShieldCheck, Wrench } from 'lucide-react';
import { WHY_CHOOSE_US, type FeatureItem } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';

function FeatureIcon({ iconKey }: { iconKey: FeatureItem['iconKey'] }) {
  const props = { className: 'w-5 h-5 text-[#B8F500]', strokeWidth: 1.65 };
  switch (iconKey) {
    case 'wrench':
      return <Wrench {...props} />;
    case 'message':
      return <MessageSquare {...props} />;
    case 'car':
      return <CarFront {...props} />;
    case 'shield':
      return <ShieldCheck {...props} />;
  }
}

export function WhyChooseUs() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="kodel-mes"
      className="py-20 md:py-28 bg-[#0A0B0C] border-t border-white/[0.06]"
    >
      <div
        ref={ref}
        className={`max-w-[1280px] mx-auto px-5 md:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-xl mb-12 md:mb-14">
          <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#B8F500] mb-3">
            Darbo principai
          </p>
          <h2 className="text-[clamp(1.85rem,3.4vw,2.85rem)] font-bold tracking-[-0.02em] leading-[1.1] text-[#F5F7F8]">
            Kodėl verta rinktis mus?
          </h2>
        </div>

        {/* Hairline 4-block architectural grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/10">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.number}
              className="group p-7 md:p-8 bg-[#0E1012] hover:bg-[#14171A] border-r border-b border-white/10 transition-colors duration-200 flex flex-col justify-between min-h-[250px]"
            >
              <div className="flex items-center justify-between mb-10">
                <span className="text-xs font-medium tracking-[0.06em] text-[#8C96A0] tabular-nums">
                  {item.number}
                </span>
                <FeatureIcon iconKey={item.iconKey} />
              </div>

              <div>
                <h3 className="text-xl font-semibold tracking-[-0.015em] text-[#F5F7F8] mb-3">
                  {item.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-[#A7B0B9]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { Phone } from 'lucide-react';
import { BUSINESS } from '../data/siteData';

export function MobileCallBar() {
  return (
    <div className="md:hidden fixed bottom-0 inset-x-0 z-30 bg-[#0A0B0C]/95 backdrop-blur-md border-t border-white/12 px-4 py-2">
      <a
        href={BUSINESS.phoneHref}
        className="flex items-center justify-center gap-2.5 w-full h-11 bg-[#B8F500] active:bg-[#CAFF2E] text-[#0A0B0C] text-[15px] font-semibold tracking-[0.01em] whitespace-nowrap"
      >
        <Phone className="w-4 h-4 shrink-0" strokeWidth={2.2} />
        <span className="tabular-nums">Skambinti {BUSINESS.phoneDisplay}</span>
      </a>
    </div>
  );
}

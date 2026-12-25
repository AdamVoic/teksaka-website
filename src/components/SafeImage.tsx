import { useState } from 'react';
import { CarFront } from 'lucide-react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  loading?: 'eager' | 'lazy';
  showIllustrativeLabel?: boolean;
}

export function SafeImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  loading = 'lazy',
  showIllustrativeLabel = false,
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#14171A] text-[#747E88] border border-white/5 ${containerClassName}`}
        role="img"
        aria-label={alt}
      >
        <CarFront className="w-8 h-8 mb-2 opacity-60" strokeWidth={1.5} />
        <span className="text-xs tracking-wide px-4 text-center">
          Vaizdas šiuo metu nepasiekiamas
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#101214] ${containerClassName}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
      {showIllustrativeLabel && (
        <span className="pointer-events-none absolute bottom-3 right-3 text-[11px] tracking-[0.02em] text-[#E6EBEF]/80 bg-[#0A0B0C]/75 backdrop-blur-sm px-2 py-0.5 border border-white/10">
          Ilustracinė nuotrauka
        </span>
      )}
    </div>
  );
}

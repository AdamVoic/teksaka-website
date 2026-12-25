interface ServiceVisualProps {
  variant: 'maintenance-svg' | 'chassis-svg';
}

export function ServiceVisual({ variant }: ServiceVisualProps) {
  if (variant === 'maintenance-svg') {
    return (
      <div
        className="relative w-full h-full bg-[#101214] overflow-hidden flex items-center justify-center"
        aria-hidden="true"
      >
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#0A0B0C] via-transparent to-[#B8F500]/[0.05]" />
        <svg
          viewBox="0 0 320 180"
          fill="none"
          className="relative w-4/5 max-w-[290px] h-auto transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        >
          {/* Minimal inspection schematic frame */}
          <rect
            x="24"
            y="24"
            width="272"
            height="132"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth="1"
          />
          <line x1="24" y1="54" x2="296" y2="54" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
          <circle cx="42" cy="39" r="3" fill="#B8F500" />
          <line x1="56" y1="39" x2="136" y2="39" stroke="rgba(255,255,255,0.38)" strokeWidth="1.5" />
          {/* Check lines */}
          <rect x="44" y="72" width="10" height="10" stroke="#B8F500" strokeWidth="1.2" />
          <path d="M46.5 77L48.5 79L52 75" stroke="#B8F500" strokeWidth="1.2" />
          <line x1="66" y1="77" x2="208" y2="77" stroke="rgba(255,255,255,0.32)" strokeWidth="1.2" />
          <line x1="230" y1="77" x2="272" y2="77" stroke="rgba(255,255,255,0.18)" strokeWidth="1.2" />

          <rect x="44" y="96" width="10" height="10" stroke="#B8F500" strokeWidth="1.2" />
          <path d="M46.5 101L48.5 103L52 99" stroke="#B8F500" strokeWidth="1.2" />
          <line x1="66" y1="101" x2="184" y2="101" stroke="rgba(255,255,255,0.32)" strokeWidth="1.2" />
          <line x1="230" y1="101" x2="272" y2="101" stroke="rgba(255,255,255,0.18)" strokeWidth="1.2" />

          <rect x="44" y="120" width="10" height="10" stroke="rgba(255,255,255,0.38)" strokeWidth="1.2" />
          <line x1="66" y1="125" x2="218" y2="125" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          <line x1="230" y1="125" x2="272" y2="125" stroke="rgba(184,245,0,0.45)" strokeWidth="1.2" />

          {/* Corner measurement ticks */}
          <path d="M18 32V18H32" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
          <path d="M302 148V162H288" stroke="rgba(184,245,0,0.55)" strokeWidth="1" />
        </svg>
        <span className="pointer-events-none absolute bottom-3 right-3 text-[11px] tracking-[0.02em] text-[#9EA7B0]/85 bg-[#0A0B0C]/75 px-2 py-0.5 border border-white/10">
          Techninė schema
        </span>
      </div>
    );
  }

  return (
    <div
      className="relative w-full h-full bg-[#101214] overflow-hidden flex items-center justify-center"
      aria-hidden="true"
    >
      <div
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.16) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.16) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-bl from-[#B8F500]/[0.05] via-transparent to-[#0A0B0C]" />
      <svg
        viewBox="0 0 320 180"
        fill="none"
        className="relative w-4/5 max-w-[290px] h-auto transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      >
        {/* Minimal vehicle chassis & axle geometry */}
        <line x1="20" y1="90" x2="300" y2="90" stroke="rgba(255,255,255,0.16)" strokeWidth="1" strokeDasharray="4 4" />
        {/* Front & Rear wheel assemblies */}
        <rect x="64" y="28" width="24" height="44" rx="2" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" />
        <rect x="64" y="108" width="24" height="44" rx="2" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" />
        <rect x="232" y="28" width="24" height="44" rx="2" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" />
        <rect x="232" y="108" width="24" height="44" rx="2" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" />
        {/* Axles and control arms */}
        <line x1="76" y1="72" x2="76" y2="108" stroke="#B8F500" strokeWidth="1.6" />
        <line x1="244" y1="72" x2="244" y2="108" stroke="rgba(255,255,255,0.55)" strokeWidth="1.6" />
        <line x1="76" y1="90" x2="244" y2="90" stroke="rgba(255,255,255,0.65)" strokeWidth="1.5" />
        {/* Suspension wishbone triangles */}
        <path d="M76 62L108 82V98L76 118" stroke="rgba(184,245,0,0.6)" strokeWidth="1.1" />
        <path d="M244 62L212 82V98L244 118" stroke="rgba(255,255,255,0.3)" strokeWidth="1.1" />
        {/* Pivot points */}
        <circle cx="76" cy="90" r="4" fill="#0A0B0C" stroke="#B8F500" strokeWidth="1.6" />
        <circle cx="244" cy="90" r="4" fill="#0A0B0C" stroke="#F5F7F8" strokeWidth="1.4" />
        <circle cx="108" cy="90" r="2.5" fill="#B8F500" />
        <circle cx="212" cy="90" r="2.5" fill="rgba(255,255,255,0.5)" />
        {/* Alignment ticks */}
        <line x1="56" y1="22" x2="56" y2="34" stroke="#B8F500" strokeWidth="1" />
        <line x1="96" y1="22" x2="96" y2="34" stroke="#B8F500" strokeWidth="1" />
        <line x1="56" y1="22" x2="96" y2="22" stroke="rgba(184,245,0,0.45)" strokeWidth="1" />
      </svg>
      <span className="pointer-events-none absolute bottom-3 right-3 text-[11px] tracking-[0.02em] text-[#9EA7B0]/85 bg-[#0A0B0C]/75 px-2 py-0.5 border border-white/10">
        Techninė schema
      </span>
    </div>
  );
}

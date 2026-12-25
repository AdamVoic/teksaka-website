interface TeksakaLogoProps {
  className?: string;
}

export function TeksakaLogo({ className = '' }: TeksakaLogoProps) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none ${className}`}
    >
      <svg
        width="26"
        height="26"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M4 6.5H24L20.5 11.5H16.5V22.5H11.5V11.5H7.5L4 6.5Z"
          fill="#F5F7F8"
        />
        <path
          d="M19.5 15.5L24 15.5L21 22.5H16.5L19.5 15.5Z"
          fill="#B8F500"
        />
      </svg>
      <span
        className="font-display text-[19px] font-bold tracking-[0.06em] text-[#F5F7F8] leading-none"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        TEKSAKA
      </span>
    </span>
  );
}

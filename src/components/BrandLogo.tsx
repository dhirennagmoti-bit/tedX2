import { EVENT_CONFIG } from '../data/eventContent';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandLogo({ size = 'md', className = '' }: BrandLogoProps) {
  const heightClass =
    size === 'sm' ? 'h-6 sm:h-7' : size === 'lg' ? 'h-12 sm:h-16 md:h-20' : 'h-8 sm:h-9';

  return (
    <span className={`inline-flex items-center select-none ${className}`}>
      <img
        src={EVENT_CONFIG.logoWhite}
        alt="TEDxKKWIEER — independently organized TED event"
        className={`${heightClass} w-auto object-contain block`}
        draggable={false}
        onError={(e) => {
          // Graceful fallback preserving official TEDx proportions
          const el = e.currentTarget;
          el.style.display = 'none';
          const fallback = el.nextElementSibling as HTMLElement | null;
          if (fallback) fallback.style.display = 'inline-flex';
        }}
      />
      <span
        className="hidden items-baseline font-heading font-bold tracking-tight text-white"
        style={{ fontSize: size === 'lg' ? '2.4rem' : size === 'sm' ? '1.05rem' : '1.35rem' }}
      >
        <span className="text-[#e62b1e]">TED</span>
        <sup className="text-[#e62b1e] text-[0.65em] -top-[0.42em] mr-0.5 font-semibold">x</sup>
        <span className="font-normal tracking-normal text-white">KKWIEER</span>
      </span>
    </span>
  );
}

import {useState} from 'react';
import {UtensilsCrossed} from 'lucide-react';

interface FoodImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export function FoodImage({src, alt, className = '', loading = 'lazy'}: FoodImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#FFF3C4] via-[#FFF9E8] to-[#FFE5D1] text-[#252525] p-4 ${className}`}
        role="img"
        aria-label={alt}
      >
        <UtensilsCrossed className="h-7 w-7 text-[#FF8A3D]" strokeWidth={2} />
        <span className="text-xs font-semibold text-center leading-tight line-clamp-2">{alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export function SparkleMark({
  className = 'w-6 h-6 text-[#FF8A3D]',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path d="M16 1C17.2 9.5 22.5 14.8 31 16C22.5 17.2 17.2 22.5 16 31C14.8 22.5 9.5 17.2 1 16C9.5 14.8 14.8 9.5 16 1Z" />
    </svg>
  );
}

export function SquiggleUnderline({
  className = 'w-full h-3 text-[#FF8A3D]',
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 16"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 10.5C38 2.5 78 14.5 118 8C158 1.5 198 13.5 237 6.5"
        stroke="currentColor"
        strokeWidth="5.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function CurlyArrow({className = 'w-16 h-12 text-[#252525]'}: {className?: string}) {
  return (
    <svg viewBox="0 0 92 64" fill="none" aria-hidden="true" className={className}>
      <path
        d="M6 12C22 40 52 50 82 36"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeDasharray="6 6"
      />
      <path
        d="M70 28L85 35L76 50"
        stroke="currentColor"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

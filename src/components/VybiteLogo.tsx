import {ASSETS} from '../data/assets';

interface VybiteLogoProps {
  variant?: 'dark' | 'light';
  className?: string;
}

export function VybiteLogo({variant = 'dark', className = ''}: VybiteLogoProps) {
  const textColor = variant === 'light' ? 'text-white' : 'text-[#252525]';

  return (
    <span className={`inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 ${className}`}>
      <span
        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-xl ${
          variant === 'light' ? 'bg-[#FFFDF8] ring-1 ring-white/15' : 'bg-transparent'
        }`}
      >
        <img
          src={ASSETS.logo}
          alt="Vybite logo"
          className={`h-full w-full object-cover ${
            variant === 'light' ? 'scale-[1.06]' : 'scale-[1.28] mix-blend-multiply'
          }`}
        />
      </span>
      <span
        className={`font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight leading-none ${textColor}`}
      >
        VYBITE
      </span>
    </span>
  );
}

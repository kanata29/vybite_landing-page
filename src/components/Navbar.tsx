import {useEffect, useState} from 'react';
import {Menu, X} from 'lucide-react';
import type {Language, SiteCopy} from '../types/vybite';
import {VybiteLogo} from './VybiteLogo';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  copy: SiteCopy['nav'];
  onOpenGetStarted: () => void;
}

export function Navbar({lang, onChangeLang, copy, onOpenGetStarted}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, {passive: true});
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md border-b border-[#252525]/10 shadow-[0_6px_24px_-16px_rgba(37,37,37,0.18)]'
          : 'bg-[#FFF9E8]/90 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 lg:gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-line brand logo */}
        <a
          href="#home"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#252525] rounded-lg whitespace-nowrap shrink-0"
          aria-label="VYBITE Home"
        >
          <VybiteLogo variant="dark" />
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-6"
        >
          {copy.links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative py-1 text-sm font-semibold text-[#4A4A4A] hover:text-[#252525] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#252525] rounded"
            >
              {link.label}
              <span className="absolute left-0 right-0 -bottom-0.5 h-[2.5px] origin-left scale-x-0 rounded-full bg-[#FFD43B] transition-transform duration-200 ease-out group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* Zone 3: Language toggle + primary CTA action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div
            role="group"
            aria-label={copy.langToggleAria}
            className="inline-flex items-center rounded-full border-2 border-[#252525] bg-white p-0.5"
          >
            <button
              type="button"
              onClick={() => onChangeLang('en')}
              aria-pressed={lang === 'en'}
              className={`rounded-full px-2.5 py-1 text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                lang === 'en'
                  ? 'bg-[#252525] text-[#FFD43B]'
                  : 'text-[#4A4A4A] hover:text-[#252525]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onChangeLang('id')}
              aria-pressed={lang === 'id'}
              className={`rounded-full px-2.5 py-1 text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                lang === 'id'
                  ? 'bg-[#252525] text-[#FFD43B]'
                  : 'text-[#4A4A4A] hover:text-[#252525]'
              }`}
            >
              ID
            </button>
          </div>

          <button
            type="button"
            onClick={onOpenGetStarted}
            className="hidden md:inline-flex items-center justify-center rounded-full bg-[#FFD43B] border-2 border-[#252525] px-5 py-2 text-sm font-bold text-[#252525] vy-shadow-pop-sm transition-all duration-150 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#252525]"
          >
            {copy.cta}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#252525] bg-white text-[#252525] transition-colors hover:bg-[#FFD43B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#252525]"
            aria-label={menuOpen ? copy.closeMenuAria : copy.openMenuAria}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      {menuOpen && (
        <div className="lg:hidden border-t border-[#252525]/10 bg-white px-5 pb-6 pt-4 shadow-xl">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {copy.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-base font-semibold text-[#252525] transition-colors hover:bg-[#FFF9E8]"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenGetStarted();
              }}
              className="mt-3 flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#FFD43B] border-2 border-[#252525] px-5 py-2.5 text-sm font-bold text-[#252525] vy-shadow-pop-sm transition-all cursor-pointer"
            >
              {copy.cta}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}

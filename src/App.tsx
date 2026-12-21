import {useEffect, useState} from 'react';
import {ArrowDown, ArrowRight} from 'lucide-react';
import {SparkleMark, SquiggleUnderline} from './components/Doodles';
import {HeroPhoneMockup} from './components/HeroPhoneMockup';
import {
  CravingTicker,
  CtaSection,
  FeaturesSection,
  Footer,
  HowItWorksSection,
  ProblemSection,
  SolutionSection,
  WhyVybiteSection,
} from './components/LandingSections';
import {GetStartedModal, SpotDetailModal} from './components/Modals';
import {Navbar} from './components/Navbar';
import {SITE_COPY} from './data/translations';
import type {Language} from './types/vybite';

const LANG_STORAGE_KEY = 'vybite-lang';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'id' || saved === 'en' ? saved : 'en';
    } catch {
      return 'en';
    }
  });
  const [getStartedOpen, setGetStartedOpen] = useState(false);
  const [selectedSpotId, setSelectedSpotId] = useState<string | null>(null);
  const [savedIds, setSavedIds] = useState<string[]>(['broth-corner']);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }, [lang]);

  const copy = SITE_COPY[lang];
  const selectedSpot = selectedSpotId
    ? copy.spots.find((spot) => spot.id === selectedSpotId) ?? null
    : null;

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-[#FFF9E8] text-[#252525]">
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        copy={copy.nav}
        onOpenGetStarted={() => setGetStartedOpen(true)}
      />

      <main>
        {/* B. HERO SECTION */}
        <section
          id="home"
          className="relative mx-auto max-w-6xl px-5 sm:px-8 pt-10 pb-16 lg:pt-14 lg:pb-24"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-12 -left-16 h-64 w-64 rounded-full bg-[#FFD43B]/28 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-0 top-1/3 h-72 w-72 rounded-full bg-[#FF8A3D]/14 blur-3xl"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            <div className="lg:col-span-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 text-sm font-bold text-[#E87122]">
                <SparkleMark className="h-4 w-4 text-[#FF8A3D]" />
                <span>{copy.hero.tagline}</span>
              </div>

              <h1 className="mt-4 font-[family-name:var(--font-display)] text-[clamp(2.5rem,5.2vw,4.15rem)] font-extrabold tracking-tight text-[#252525] leading-[1.03]">
                {copy.hero.titleBefore}{' '}
                <span className="relative inline-block">
                  {copy.hero.titleHighlight}
                  <SquiggleUnderline className="absolute -bottom-1.5 left-0 right-0 h-3 text-[#FFD43B]" />
                </span>{' '}
                {copy.hero.titleAfter}
              </h1>

              <p className="mx-auto lg:mx-0 mt-6 max-w-xl text-base sm:text-lg text-[#4A4A4A] leading-relaxed">
                {copy.hero.subtitle}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5">
                <a
                  href="#explore"
                  className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border-2 border-[#252525] bg-[#FFD43B] px-7 py-3 text-base font-bold text-[#252525] vy-shadow-pop-sm transition-all whitespace-nowrap"
                >
                  {copy.hero.primaryCta}
                  <ArrowRight className="h-4 w-4" />
                </a>

                <a
                  href="#features"
                  className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-full border-2 border-[#252525] bg-white px-7 py-3 text-base font-bold text-[#252525] transition-colors hover:bg-[#FFF3C4] whitespace-nowrap"
                >
                  {copy.hero.secondaryCta}
                  <ArrowDown className="h-4 w-4" />
                </a>
              </div>

              <p className="mt-7 text-xs sm:text-sm font-semibold text-[#6C6860]">
                {copy.hero.metaLine}
              </p>
            </div>

            <div className="lg:col-span-6">
              <HeroPhoneMockup
                copy={copy.phone}
                spots={copy.spots}
                savedIds={savedIds}
                onToggleSave={toggleSave}
                onSelectSpot={(id) => setSelectedSpotId(id)}
              />
            </div>
          </div>
        </section>

        <CravingTicker items={copy.ticker} />
        <ProblemSection copy={copy.problem} />
        <SolutionSection
          copy={copy.solution}
          onOpenGetStarted={() => setGetStartedOpen(true)}
        />
        <FeaturesSection copy={copy.features} />
        <HowItWorksSection copy={copy.howItWorks} />
        <WhyVybiteSection
          copy={copy.why}
          onOpenGetStarted={() => setGetStartedOpen(true)}
        />
        <CtaSection
          copy={copy.cta}
          onOpenGetStarted={() => setGetStartedOpen(true)}
        />
      </main>

      <Footer copy={copy.footer} navLinks={copy.nav.links} />

      <GetStartedModal
        open={getStartedOpen}
        copy={copy.getStartedModal}
        onClose={() => setGetStartedOpen(false)}
      />

      <SpotDetailModal
        spot={selectedSpot}
        copy={copy.spotModal}
        isSaved={selectedSpot ? savedIds.includes(selectedSpot.id) : false}
        onToggleSave={toggleSave}
        onClose={() => setSelectedSpotId(null)}
        onGetStarted={() => setGetStartedOpen(true)}
      />
    </div>
  );
}

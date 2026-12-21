import type {CSSProperties} from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock,
  Compass,
  Instagram,
  Mail,
  MapPin,
  MessageSquare,
  Star,
  Wallet,
} from 'lucide-react';
import {ASSETS} from '../data/assets';
import {useReveal} from '../hooks/useReveal';
import type {SiteCopy} from '../types/vybite';
import {CurlyArrow, FoodImage, SparkleMark, SquiggleUnderline} from './Doodles';
import {VybiteLogo} from './VybiteLogo';

/* Subtle playful horizontal food mood band */
export function CravingTicker({items}: {items: SiteCopy['ticker']}) {
  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y-2 border-[#252525] bg-[#252525] py-3.5 text-[#FFD43B]"
    >
      <div className="flex w-max animate-vy-marquee items-center gap-8 whitespace-nowrap">
        {[...items, ...items].map((label, idx) => (
          <div key={`${label}-${idx}`} className="inline-flex items-center gap-8">
            <span className="font-[family-name:var(--font-display)] text-sm sm:text-base font-extrabold tracking-tight">
              {label}
            </span>
            <SparkleMark className="h-4 w-4 text-[#FF8A3D] shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}

/* C. PROBLEM SECTION */
export function ProblemSection({copy}: {copy: SiteCopy['problem']}) {
  const {ref, visible} = useReveal<HTMLElement>();

  const renderIcon = (iconName: SiteCopy['problem']['items'][number]['iconName']) => {
    switch (iconName) {
      case 'clock':
        return <Clock className="h-5 w-5" strokeWidth={2.3} />;
      case 'compass':
        return <Compass className="h-5 w-5" strokeWidth={2.3} />;
      case 'wallet':
        return <Wallet className="h-5 w-5" strokeWidth={2.3} />;
      case 'message':
        return <MessageSquare className="h-5 w-5" strokeWidth={2.3} />;
    }
  };

  return (
    <section
      id="problem"
      ref={ref}
      className={`mx-auto max-w-6xl px-5 sm:px-8 py-20 lg:py-24 vy-reveal ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#E87122]">{copy.kicker}</p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#252525] leading-[1.08]">
            {copy.headline}
          </h2>
        </div>
        <p className="max-w-sm text-base text-[#4A4A4A] leading-relaxed">{copy.sideNote}</p>
      </div>

      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {copy.items.map((item, idx) => (
          <article
            key={item.number}
            className={`group flex flex-col justify-between rounded-3xl border-2 border-[#252525] p-6 transition-transform duration-200 hover:-translate-y-1.5 vy-shadow-soft ${
              item.bgClass
            } ${idx % 2 === 1 ? 'lg:translate-y-5' : ''}`}
          >
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl border-2 border-[#252525] bg-[#FFD43B] text-[#252525] transition-transform duration-200 group-hover:rotate-6">
                  {renderIcon(item.iconName)}
                </span>
                <span className="font-[family-name:var(--font-display)] text-lg font-extrabold text-[#252525]/35 tabular-nums">
                  {item.number}
                </span>
              </div>

              <h3 className="mt-6 font-[family-name:var(--font-display)] text-xl font-extrabold tracking-tight text-[#252525]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4A4A4A]">
                {item.description}
              </p>
            </div>

            <p className="mt-6 pt-3 border-t border-[#252525]/10 text-xs font-bold text-[#6C6860]">
              {item.mood}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}

/* D. SOLUTION / INTRODUCING VYBITE (filter bar and spot grid removed per user request) */
export function SolutionSection({
  copy,
  onOpenGetStarted,
}: {
  copy: SiteCopy['solution'];
  onOpenGetStarted: () => void;
}) {
  const {ref, visible} = useReveal<HTMLElement>();

  return (
    <section
      id="explore"
      ref={ref}
      className={`border-y-2 border-[#252525] bg-white py-20 lg:py-24 vy-reveal ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-bold text-[#E87122]">{copy.kicker}</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#252525] leading-[1.08]">
              {copy.titleBefore}{' '}
              <span className="relative inline-block">
                {copy.titleHighlight}
                <SquiggleUnderline className="absolute -bottom-2 left-0 right-0 h-3 text-[#FFD43B]" />
              </span>{' '}
              {copy.titleAfter}
            </h2>
          </div>

          <div className="lg:col-span-5">
            <p className="text-base text-[#4A4A4A] leading-relaxed">{copy.description}</p>
          </div>
        </div>

        {/* Clean 3-pillar editorial overview */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-[#252525]/12 pt-10">
          {copy.pillars.map((pillar, idx) => (
            <div key={pillar.title} className="space-y-2.5">
              <span className="font-[family-name:var(--font-display)] text-sm font-extrabold text-[#E87122] tabular-nums">
                0{idx + 1}
              </span>
              <h3 className="font-[family-name:var(--font-display)] text-xl font-extrabold text-[#252525]">
                {pillar.title}
              </h3>
              <p className="text-sm leading-relaxed text-[#4A4A4A]">{pillar.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onOpenGetStarted}
            className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-[#252525] bg-[#FFD43B] px-7 py-3 text-sm font-bold text-[#252525] vy-shadow-pop-sm transition-all cursor-pointer"
          >
            {copy.ctaPrimary}
            <ArrowRight className="h-4 w-4" />
          </button>
          <a
            href="#features"
            className="inline-flex min-h-[48px] items-center justify-center gap-1.5 text-sm font-bold text-[#252525] underline decoration-[#FF8A3D] decoration-2 underline-offset-4 hover:text-[#E87122] transition-colors"
          >
            {copy.ctaSecondary}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* E. FEATURES SECTION (ASYMMETRIC BENTO GRID) */
export function FeaturesSection({copy}: {copy: SiteCopy['features']}) {
  const {ref, visible} = useReveal<HTMLElement>();

  const toneClasses = {
    yellow: 'bg-[#FFD43B] text-[#252525]',
    charcoal: 'bg-[#252525] text-white',
    white: 'bg-white text-[#252525]',
    cream: 'bg-[#FFF3C4] text-[#252525]',
    orange: 'bg-[#FF8A3D] text-white',
  };

  return (
    <section
      id="features"
      ref={ref}
      className={`mx-auto max-w-6xl px-5 sm:px-8 py-20 lg:py-24 vy-reveal ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-sm font-bold text-[#E87122]">{copy.kicker}</p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#252525] leading-[1.08]">
            {copy.headline}
          </h2>
        </div>
        <p className="max-w-sm text-base text-[#4A4A4A] leading-relaxed">{copy.sideNote}</p>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-5">
        {copy.items.map((feature) => {
          const isDark = feature.tone === 'charcoal' || feature.tone === 'orange';
          return (
            <article
              key={feature.id}
              className={`group flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#252525] p-6 sm:p-7 transition-transform duration-200 hover:-translate-y-1 vy-shadow-soft ${
                feature.span
              } ${toneClasses[feature.tone]}`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className={feature.image ? 'max-w-sm' : ''}>
                  <p
                    className={`text-xs font-bold tabular-nums ${
                      isDark ? 'text-white/80' : 'text-[#252525]/65'
                    }`}
                  >
                    {feature.index} · {feature.highlight}
                  </p>
                  <h3 className="mt-2 font-[family-name:var(--font-display)] text-2xl font-extrabold tracking-tight leading-tight">
                    {feature.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm sm:text-[15px] leading-relaxed ${
                      isDark ? 'text-white/90' : 'text-[#4A4A4A]'
                    }`}
                  >
                    {feature.description}
                  </p>
                </div>
              </div>

              {feature.image ? (
                <div className="mt-6 h-44 sm:h-48 w-full overflow-hidden rounded-2xl border-2 border-[#252525] bg-[#FFF9E8]">
                  <FoodImage
                    src={feature.image}
                    alt={feature.imageAlt || feature.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              ) : (
                <div
                  className={`mt-6 rounded-2xl border-2 p-4 ${
                    isDark
                      ? 'border-white/20 bg-white/10'
                      : 'border-[#252525]/15 bg-[#FFF9E8]'
                  }`}
                >
                  {feature.id === 'personalized-recs' ? (
                    <div className="space-y-2.5 text-xs font-semibold">
                      <div className="flex items-center justify-between">
                        <span className="text-white/85">{copy.moodLabel}</span>
                        <span className="text-[#FFD43B]">{copy.moodValue}</span>
                      </div>
                      <div className="h-px bg-white/15" />
                      <div className="flex items-center justify-between">
                        <span className="text-white/85">{copy.budgetLabel}</span>
                        <span className="text-[#FFD43B] tabular-nums">{copy.budgetValue}</span>
                      </div>
                      <div className="h-px bg-white/15" />
                      <div className="flex items-center justify-between">
                        <span className="text-white/85">{copy.distanceLabel}</span>
                        <span className="text-[#FFD43B] tabular-nums">{copy.distanceValue}</span>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="flex items-center gap-1 text-[#252525]">
                        {[1, 2, 3, 4, 5].map((n) => (
                          <Star
                            key={n}
                            className="h-4 w-4 fill-[#FFD43B] text-[#252525]"
                          />
                        ))}
                        <span className="ml-1.5 text-xs font-extrabold tabular-nums">4.9</span>
                      </div>
                      <p className="text-xs font-medium text-[#4A4A4A] leading-relaxed">
                        {copy.reviewQuote}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}

/* F. HOW IT WORKS */
export function HowItWorksSection({copy}: {copy: SiteCopy['howItWorks']}) {
  const {ref, visible} = useReveal<HTMLElement>();

  return (
    <section
      id="how-it-works"
      ref={ref}
      className={`border-y-2 border-[#252525] bg-[#FFF3C4] py-20 lg:py-24 vy-reveal ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-bold text-[#252525]/75">{copy.kicker}</p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#252525] leading-[1.08]">
            {copy.headline}
          </h2>
          <p className="mt-3 text-base text-[#4A4A4A]">{copy.subtitle}</p>
        </div>

        <div className="relative mt-14 grid grid-cols-1 md:grid-cols-3 gap-7">
          {copy.steps.map((item, idx) => (
            <div key={item.step} className="relative flex flex-col">
              {idx < 2 && (
                <CurlyArrow className="pointer-events-none hidden lg:block absolute -right-8 top-20 z-20 h-11 w-14 text-[#252525]" />
              )}

              <article className="flex h-full flex-col rounded-3xl border-2 border-[#252525] bg-white p-5 transition-transform duration-200 hover:-translate-y-1.5 shadow-[0_6px_0_0_#252525]">
                <div className="flex items-center justify-between">
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl border-2 border-[#252525] font-[family-name:var(--font-display)] text-lg font-extrabold tabular-nums ${item.accent}`}
                  >
                    {item.step}
                  </span>
                  <span className="text-xs font-bold text-[#6C6860]">
                    {copy.stepPrefix} {item.step}
                  </span>
                </div>

                <div className="mt-5 h-44 w-full overflow-hidden rounded-2xl border-2 border-[#252525] bg-[#FFF9E8]">
                  <FoodImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover"
                  />
                </div>

                <h3 className="mt-5 font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#252525]">
                  {item.step} — {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A4A4A]">
                  {item.description}
                </p>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* G. WHY VYBITE? */
export function WhyVybiteSection({
  copy,
  onOpenGetStarted,
}: {
  copy: SiteCopy['why'];
  onOpenGetStarted: () => void;
}) {
  const {ref, visible} = useReveal<HTMLElement>();

  return (
    <section
      id="about"
      ref={ref}
      className={`mx-auto max-w-6xl px-5 sm:px-8 py-20 lg:py-24 vy-reveal ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-6 flex flex-col">
          <div className="relative flex-1 overflow-hidden rounded-[32px] border-2 border-[#252525] bg-[#FFE5D1] shadow-[0_8px_0_0_#252525] min-h-[340px]">
            <FoodImage
              src={ASSETS.friends}
              alt={copy.imageAlt}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#252525]/85 via-[#252525]/45 to-transparent p-6 text-white">
              <p className="font-[family-name:var(--font-display)] text-2xl font-extrabold leading-tight">
                {copy.imageCaptionTitle}
              </p>
              <p className="mt-1.5 text-sm text-white/85">{copy.imageCaptionSub}</p>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 flex flex-col justify-center">
          <p className="text-sm font-bold text-[#E87122]">{copy.kicker}</p>
          <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#252525] leading-[1.08]">
            {copy.headline}
          </h2>

          <ul className="mt-8 divide-y divide-[#252525]/12 border-y border-[#252525]/12">
            {copy.points.map((point) => (
              <li key={point.title} className="flex items-start gap-3.5 py-4">
                <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border-2 border-[#252525] bg-[#FFD43B] text-[#252525]">
                  <Check className="h-4 w-4" strokeWidth={3} />
                </span>
                <div>
                  <h3 className="font-[family-name:var(--font-display)] text-lg font-extrabold text-[#252525] leading-snug">
                    {point.title}
                  </h3>
                  <p className="mt-0.5 text-sm text-[#4A4A4A] leading-relaxed">
                    {point.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <button
              type="button"
              onClick={onOpenGetStarted}
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border-2 border-[#252525] bg-[#252525] px-7 py-3 text-sm font-bold text-[#FFD43B] transition-transform duration-150 hover:-translate-y-0.5 cursor-pointer"
            >
              {copy.cta}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/* H. CALL TO ACTION */
export function CtaSection({
  copy,
  onOpenGetStarted,
}: {
  copy: SiteCopy['cta'];
  onOpenGetStarted: () => void;
}) {
  const {ref, visible} = useReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      className={`border-t-2 border-[#252525] bg-[#FFD43B] py-20 lg:py-24 relative overflow-hidden vy-reveal ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div
        style={{'--vy-rot': '-8deg'} as CSSProperties}
        className="animate-vy-float-slow pointer-events-none hidden lg:block absolute left-10 top-14 w-36 overflow-hidden rounded-3xl border-2 border-[#252525] bg-white p-1.5 shadow-[0_8px_0_0_#252525]"
      >
        <FoodImage
          src={ASSETS.burger}
          alt="Double smash burger"
          className="h-28 w-full rounded-2xl object-cover"
        />
      </div>

      <div
        style={{'--vy-rot': '7deg'} as CSSProperties}
        className="animate-vy-float pointer-events-none hidden lg:block absolute right-10 bottom-14 w-36 overflow-hidden rounded-3xl border-2 border-[#252525] bg-white p-1.5 shadow-[0_8px_0_0_#252525]"
      >
        <FoodImage
          src={ASSETS.ramen}
          alt="Spicy golden ramen bowl"
          className="h-28 w-full rounded-2xl object-cover"
        />
      </div>

      <SparkleMark className="pointer-events-none absolute left-1/4 top-10 h-7 w-7 text-white" />
      <SparkleMark className="pointer-events-none absolute right-1/4 bottom-10 h-6 w-6 text-[#FF8A3D]" />

      <div className="relative z-10 mx-auto max-w-3xl px-5 sm:px-8 text-center">
        <p className="text-sm font-bold text-[#252525]/80">{copy.kicker}</p>
        <h2 className="mt-3 font-[family-name:var(--font-display)] text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#252525] leading-[1.04]">
          {copy.headline}
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base sm:text-lg font-medium text-[#252525]/85 leading-relaxed">
          {copy.subtitle}
        </p>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={onOpenGetStarted}
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full border-2 border-[#252525] bg-[#252525] px-8 py-3.5 text-base font-bold text-white shadow-[0_6px_0_0_#FF8A3D] transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#1a1a1a] cursor-pointer"
          >
            {copy.primaryBtn}
            <ArrowRight className="h-4 w-4 text-[#FFD43B]" />
          </button>

          <a
            href="https://vybite.click/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center justify-center gap-1.5 rounded-full border-2 border-[#252525] bg-white px-7 py-3.5 text-base font-bold text-[#252525] vy-shadow-pop-sm transition-all"
          >
            {copy.secondaryBtn}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* I. FOOTER */
export function Footer({
  copy,
  navLinks,
}: {
  copy: SiteCopy['footer'];
  navLinks: SiteCopy['nav']['links'];
}) {
  return (
    <footer className="border-t-2 border-[#252525] bg-[#252525] text-white">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <a href="#home" aria-label="VYBITE Home">
              <VybiteLogo variant="light" />
            </a>
            <p className="mt-4 font-[family-name:var(--font-display)] text-lg font-bold text-[#FFD43B]">
              {copy.tagline}
            </p>
            <p className="mt-2 max-w-xs text-sm text-white/75 leading-relaxed">
              {copy.description}
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-bold tracking-wide text-white/60">
              {copy.exploreHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm font-semibold">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/85 hover:text-[#FFD43B] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-bold tracking-wide text-white/60">
              {copy.connectHeading}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-white/85">
              <li>
                <a
                  href={`mailto:${copy.email}`}
                  className="inline-flex items-center gap-2 hover:text-[#FFD43B] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#FFD43B] shrink-0" />
                  {copy.email}
                </a>
              </li>
              <li>
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#FF8A3D] shrink-0" />
                  {copy.location}
                </span>
              </li>
            </ul>

            <div className="mt-5 flex items-center gap-3">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Vybite on Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#FFD43B] hover:bg-[#FFD43B] hover:text-[#252525] transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${copy.email}`}
                aria-label="Email Vybite"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#FFD43B] hover:bg-[#FFD43B] hover:text-[#252525] transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
              <a
                href="https://vybite.click/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Open Vybite web prototype"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#FFD43B] hover:bg-[#FFD43B] hover:text-[#252525] transition-colors"
              >
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-white/15 pt-6 text-xs text-white/65">
          <p>{copy.copyright}</p>
        </div>
      </div>
    </footer>
  );
}

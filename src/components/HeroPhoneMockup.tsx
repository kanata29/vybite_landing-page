import {type CSSProperties, useState} from 'react';
import {Bookmark, Heart, MapPin, Search, Star} from 'lucide-react';
import {ASSETS} from '../data/assets';
import type {CravingTabKey, LocalizedSpot, SiteCopy} from '../types/vybite';
import {FoodImage, SparkleMark} from './Doodles';

interface HeroPhoneMockupProps {
  copy: SiteCopy['phone'];
  spots: LocalizedSpot[];
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onSelectSpot: (id: string) => void;
}

export function HeroPhoneMockup({
  copy,
  spots,
  savedIds,
  onToggleSave,
  onSelectSpot,
}: HeroPhoneMockupProps) {
  const [phoneTab, setPhoneTab] = useState<CravingTabKey>('All');

  const filtered =
    phoneTab === 'All' ? spots : spots.filter((spot) => spot.categoryKey === phoneTab);

  const featuredSpot = filtered[0] ?? spots[0];
  const secondarySpots =
    phoneTab === 'All'
      ? spots.filter((s) => s.id !== featuredSpot.id).slice(0, 2)
      : filtered.slice(1, 3);

  const isFeaturedSaved = savedIds.includes(featuredSpot.id);

  return (
    <div className="relative mx-auto flex w-full max-w-[460px] items-center justify-center py-6 lg:py-4">
      {/* Organic playful background blob */}
      <div
        aria-hidden="true"
        className="absolute inset-x-4 top-10 bottom-8 rounded-[48%_52%_44%_56%/54%_46%_54%_46%] bg-[#FFD43B] opacity-90"
      />
      <div
        aria-hidden="true"
        className="absolute -right-2 top-20 h-32 w-32 rounded-full bg-[#FF8A3D]/35 blur-2xl"
      />

      {/* Minimal sparkle doodles */}
      <SparkleMark className="pointer-events-none absolute -top-1 right-10 h-8 w-8 text-[#FF8A3D] animate-vy-float-slow" />
      <SparkleMark className="pointer-events-none absolute bottom-10 -left-1 h-6 w-6 text-[#252525] animate-vy-float" />
      <SparkleMark className="pointer-events-none hidden sm:block absolute top-1/2 -right-5 h-5 w-5 text-[#252525]" />

      {/* Floating food sticker 1 — Smash Burger */}
      <div
        style={{'--vy-rot': '-7deg'} as CSSProperties}
        className="animate-vy-float pointer-events-none absolute -left-2 sm:-left-10 top-10 z-20 hidden sm:flex flex-col items-center rounded-2xl border-2 border-[#252525] bg-white p-1.5 shadow-[0_8px_0_0_#252525]"
      >
        <div className="h-16 w-16 overflow-hidden rounded-xl bg-[#FFF9E8]">
          <FoodImage
            src={ASSETS.burger}
            alt="Double smash burger sticker"
            className="h-full w-full object-cover"
            loading="eager"
          />
        </div>
        <span className="mt-1 px-1 text-[11px] font-bold text-[#252525] whitespace-nowrap">
          {copy.stickerSmash}
        </span>
      </div>

      {/* Floating food sticker 2 — Iced Coffee */}
      <div
        style={{'--vy-rot': '8deg'} as CSSProperties}
        className="animate-vy-float-slow pointer-events-none absolute -right-2 sm:-right-9 top-24 z-20 hidden sm:flex flex-col items-center rounded-2xl border-2 border-[#252525] bg-white p-1.5 shadow-[0_8px_0_0_#252525]"
      >
        <div className="h-16 w-16 overflow-hidden rounded-xl bg-[#FFF9E8]">
          <FoodImage
            src={ASSETS.coffee}
            alt="Iced caramel latte sticker"
            className="h-full w-full object-cover"
            loading="eager"
          />
        </div>
        <span className="mt-1 px-1 text-[11px] font-bold text-[#252525] whitespace-nowrap">
          {copy.stickerCafe}
        </span>
      </div>

      {/* Floating food sticker 3 — Mango Croffle */}
      <div
        style={{'--vy-rot': '-5deg'} as CSSProperties}
        className="animate-vy-float pointer-events-none absolute -right-2 sm:-right-7 bottom-12 z-20 hidden sm:flex items-center gap-2.5 rounded-2xl border-2 border-[#252525] bg-[#FFF9E8] px-3 py-2 shadow-[0_6px_0_0_#252525]"
      >
        <div className="h-11 w-11 overflow-hidden rounded-xl border border-[#252525]/15">
          <FoodImage
            src={ASSETS.croffle}
            alt="Mango honey croffle dessert"
            className="h-full w-full object-cover"
            loading="eager"
          />
        </div>
        <div className="pr-1">
          <p className="text-xs font-extrabold leading-tight text-[#252525] whitespace-nowrap">
            {copy.stickerDealsTitle}
          </p>
          <p className="text-[11px] font-medium text-[#6C6860] whitespace-nowrap">
            {copy.stickerDealsSub}
          </p>
        </div>
      </div>

      {/* Smartphone Mockup */}
      <div className="relative z-10 w-[290px] sm:w-[312px] rounded-[42px] border-[7px] border-[#252525] bg-[#FFF9E8] shadow-[0_26px_60px_-20px_rgba(37,37,37,0.38)] overflow-hidden">
        {/* Speaker notch */}
        <div className="flex justify-center pt-2.5 pb-1 bg-[#FFF9E8]">
          <div className="h-5 w-24 rounded-full bg-[#252525]" />
        </div>

        {/* App screen content */}
        <div className="px-4 pb-5 pt-2">
          {/* App header */}
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="font-[family-name:var(--font-display)] text-lg font-extrabold tracking-tight text-[#252525] leading-none">
                vybite
              </p>
              <p className="mt-1 flex items-center gap-1 text-[11px] font-medium text-[#6C6860]">
                <MapPin className="h-3 w-3 text-[#FF8A3D]" />
                {copy.nearby}
              </p>
            </div>
            <div className="flex h-9 items-center gap-1 rounded-full border border-[#252525]/15 bg-white px-2.5 text-xs font-bold text-[#252525] tabular-nums">
              <Bookmark className="h-3.5 w-3.5 fill-[#FFD43B] text-[#252525]" />
              {savedIds.length}
            </div>
          </div>

          {/* Search prompt bar */}
          <a
            href="#features"
            className="mt-3 flex items-center gap-2 rounded-2xl border border-[#252525]/15 bg-white px-3 py-2 text-xs font-medium text-[#6C6860] transition-colors hover:border-[#252525]/40"
          >
            <Search className="h-3.5 w-3.5 text-[#252525]" />
            <span className="truncate">{copy.searchPlaceholder}</span>
          </a>

          {/* Interactive mood filter buttons */}
          <div
            role="tablist"
            aria-label="Filter cravings in phone preview"
            className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar"
          >
            {copy.tabs.map((tab) => {
              const active = phoneTab === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setPhoneTab(tab.key)}
                  className={`rounded-full px-3 py-1 text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#252525] text-[#FFD43B]'
                      : 'bg-white text-[#4A4A4A] hover:bg-[#FFD43B]/40'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Featured spot card */}
          <div className="mt-3 overflow-hidden rounded-3xl border-2 border-[#252525] bg-white shadow-[0_4px_0_0_#252525]">
            <div className="relative h-36 w-full overflow-hidden bg-[#F7EED6]">
              <FoodImage
                src={featuredSpot.image}
                alt={featuredSpot.imageAlt}
                className="h-full w-full object-cover"
                loading="eager"
              />
              <button
                type="button"
                onClick={() => onToggleSave(featuredSpot.id)}
                aria-label={
                  isFeaturedSaved
                    ? `${copy.removeSaveAria}: ${featuredSpot.name}`
                    : `${copy.saveAria}: ${featuredSpot.name}`
                }
                className="absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#252525] bg-white/95 text-[#252525] transition-transform hover:scale-105 cursor-pointer"
              >
                <Heart
                  className={`h-4 w-4 ${
                    isFeaturedSaved ? 'fill-[#FF8A3D] text-[#FF8A3D]' : 'text-[#252525]'
                  }`}
                />
              </button>
            </div>

            <div className="p-3">
              <div className="flex items-start justify-between gap-2">
                <h3 className="font-[family-name:var(--font-display)] text-base font-extrabold leading-tight text-[#252525]">
                  {featuredSpot.name}
                </h3>
                <span className="inline-flex items-center gap-0.5 text-xs font-bold text-[#252525] tabular-nums shrink-0">
                  <Star className="h-3.5 w-3.5 fill-[#FFD43B] text-[#252525]" />
                  {featuredSpot.rating}
                </span>
              </div>

              <p className="mt-1 text-[11px] font-medium text-[#6C6860] tabular-nums">
                {featuredSpot.categoryLabel} · {featuredSpot.distance} · {featuredSpot.priceLabel}
              </p>

              <p className="mt-2 text-xs font-semibold text-[#E87122] leading-snug">
                {copy.dealPrefix}: {featuredSpot.dealText}
              </p>

              <button
                type="button"
                onClick={() => onSelectSpot(featuredSpot.id)}
                className="mt-3 flex w-full items-center justify-center rounded-full bg-[#FFD43B] border border-[#252525] py-1.5 text-xs font-bold text-[#252525] transition-colors hover:bg-[#F5BE17] cursor-pointer"
              >
                {copy.viewSpot}
              </button>
            </div>
          </div>

          {/* Secondary compact spots */}
          {secondarySpots.length > 0 && (
            <div className="mt-3 space-y-2">
              {secondarySpots.map((spot) => (
                <button
                  key={spot.id}
                  type="button"
                  onClick={() => onSelectSpot(spot.id)}
                  className="flex w-full items-center gap-2.5 rounded-2xl border border-[#252525]/12 bg-white p-2 text-left transition-colors hover:border-[#252525]/40 cursor-pointer"
                >
                  <div className="h-11 w-11 shrink-0 overflow-hidden rounded-xl bg-[#FFF3C4]">
                    <FoodImage
                      src={spot.image}
                      alt={spot.imageAlt}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-[#252525]">{spot.name}</p>
                    <p className="text-[11px] text-[#6C6860] tabular-nums">
                      {spot.area} · {spot.priceLabel}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-0.5 text-[11px] font-bold text-[#252525] tabular-nums pr-1">
                    <Star className="h-3 w-3 fill-[#FFD43B] text-[#252525]" />
                    {spot.rating}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

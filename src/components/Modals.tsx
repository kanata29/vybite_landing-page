import {type FormEvent, useEffect, useState} from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Heart,
  MapPin,
  Star,
  Tag,
  X,
} from 'lucide-react';
import type {LocalizedSpot, SiteCopy} from '../types/vybite';
import {FoodImage} from './Doodles';

interface GetStartedModalProps {
  open: boolean;
  copy: SiteCopy['getStartedModal'];
  onClose: () => void;
}

export function GetStartedModal({open, copy, onClose}: GetStartedModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selectedVibeIndices, setSelectedVibeIndices] = useState<number[]>([0]);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const toggleVibe = (idx: number) => {
    setSelectedVibeIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!name.trim()) {
      setError(copy.errorName);
      return;
    }
    if (!emailPattern.test(trimmedEmail)) {
      setError(copy.errorEmail);
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    setError('');
    onClose();
  };

  const selectedLabels =
    selectedVibeIndices.length > 0
      ? selectedVibeIndices.map((idx) => copy.vibes[idx]).filter(Boolean).join(', ')
      : copy.vibes[0];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#252525]/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="get-started-title"
      onClick={handleClose}
    >
      <div
        className="relative w-full max-w-md rounded-3xl border-2 border-[#252525] bg-[#FFF9E8] p-6 sm:p-7 shadow-[0_12px_0_0_#252525]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          aria-label={copy.closeAria}
          className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#252525] bg-white text-[#252525] transition-colors hover:bg-[#FFD43B] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {!submitted ? (
          <>
            <h3
              id="get-started-title"
              className="font-[family-name:var(--font-display)] pr-10 text-2xl font-extrabold tracking-tight text-[#252525]"
            >
              {copy.title}
            </h3>
            <p className="mt-2 text-sm text-[#4A4A4A] leading-relaxed">{copy.subtitle}</p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
              <div>
                <label htmlFor="vy-name" className="block text-xs font-bold text-[#252525] mb-1.5">
                  {copy.nameLabel}
                </label>
                <input
                  id="vy-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={copy.namePlaceholder}
                  className="w-full rounded-xl border-2 border-[#252525]/20 bg-white px-3.5 py-2.5 text-sm font-medium text-[#252525] placeholder:text-[#6C6860]/70 focus:border-[#252525] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="vy-email" className="block text-xs font-bold text-[#252525] mb-1.5">
                  {copy.emailLabel}
                </label>
                <input
                  id="vy-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={copy.emailPlaceholder}
                  className="w-full rounded-xl border-2 border-[#252525]/20 bg-white px-3.5 py-2.5 text-sm font-medium text-[#252525] placeholder:text-[#6C6860]/70 focus:border-[#252525] focus:outline-none"
                />
              </div>

              <div>
                <span className="block text-xs font-bold text-[#252525] mb-2">
                  {copy.vibeLabel}
                </span>
                <div className="flex flex-wrap gap-2">
                  {copy.vibes.map((vibe, idx) => {
                    const active = selectedVibeIndices.includes(idx);
                    return (
                      <button
                        key={vibe}
                        type="button"
                        onClick={() => toggleVibe(idx)}
                        className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors cursor-pointer ${
                          active
                            ? 'border-[#252525] bg-[#FFD43B] text-[#252525]'
                            : 'border-[#252525]/20 bg-white text-[#4A4A4A] hover:border-[#252525]/50'
                        }`}
                      >
                        {vibe}
                      </button>
                    );
                  })}
                </div>
              </div>

              {error && (
                <p role="alert" className="text-xs font-semibold text-[#C2410C]">
                  {error}
                </p>
              )}

              <button
                type="submit"
                className="flex min-h-[46px] w-full items-center justify-center rounded-full bg-[#252525] px-5 py-3 text-sm font-bold text-[#FFD43B] transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                {copy.submitBtn}
              </button>

              <a
                href="https://vybite.click/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 pt-1 text-xs font-bold text-[#4A4A4A] underline decoration-[#FF8A3D] decoration-2 underline-offset-4 hover:text-[#252525]"
              >
                {copy.visitPrototype}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </form>
          </>
        ) : (
          <div className="py-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#252525] bg-[#FFD43B] text-[#252525]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h3
              id="get-started-title"
              className="mt-4 font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#252525]"
            >
              {copy.successTitle} {name}!
            </h3>
            <p className="mt-2 text-sm text-[#4A4A4A] leading-relaxed">
              {copy.successPrefix}
              {selectedLabels}
              {copy.successMiddle}
              <span className="font-semibold text-[#252525]">{email}</span>
              {copy.successSuffix}
            </p>
            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href="https://vybite.click/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-full border-2 border-[#252525] bg-[#FFD43B] px-5 py-2.5 text-sm font-bold text-[#252525] vy-shadow-pop-sm transition-all"
              >
                {copy.openPrototypeBtn}
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <button
                type="button"
                onClick={handleClose}
                className="min-h-[42px] rounded-full text-sm font-bold text-[#4A4A4A] hover:text-[#252525] cursor-pointer"
              >
                {copy.backBtn}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface SpotDetailModalProps {
  spot: LocalizedSpot | null;
  copy: SiteCopy['spotModal'];
  isSaved: boolean;
  onToggleSave: (id: string) => void;
  onClose: () => void;
  onGetStarted: () => void;
}

export function SpotDetailModal({
  spot,
  copy,
  isSaved,
  onToggleSave,
  onClose,
  onGetStarted,
}: SpotDetailModalProps) {
  useEffect(() => {
    if (!spot) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [spot, onClose]);

  if (!spot) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#252525]/55 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="spot-detail-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-lg overflow-hidden rounded-3xl border-2 border-[#252525] bg-white shadow-[0_12px_0_0_#252525]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative h-56 w-full bg-[#FFF3C4]">
          <FoodImage
            src={spot.image}
            alt={spot.imageAlt}
            className="h-full w-full object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label={copy.closeAria}
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#252525] bg-white text-[#252525] transition-colors hover:bg-[#FFD43B] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold text-[#6C6860] tabular-nums">
                {spot.categoryLabel} · {spot.area} · {spot.distance}
              </p>
              <h3
                id="spot-detail-title"
                className="mt-1 font-[family-name:var(--font-display)] text-2xl font-extrabold text-[#252525]"
              >
                {spot.name}
              </h3>
            </div>
            <div className="text-right shrink-0">
              <div className="inline-flex items-center gap-1 font-bold text-[#252525] tabular-nums">
                <Star className="h-4 w-4 fill-[#FFD43B] text-[#252525]" />
                {spot.rating}
              </div>
              <p className="text-xs text-[#6C6860] tabular-nums">
                {spot.reviewCount} {copy.reviewsLabel}
              </p>
            </div>
          </div>

          <p className="mt-3 text-sm text-[#4A4A4A] leading-relaxed">{spot.shortNote}</p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-[#252525]/10 py-3 text-xs font-semibold text-[#252525] tabular-nums">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#FF8A3D]" />
              {copy.avgLabel} {spot.priceLabel} {copy.perPerson}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#FF8A3D]" />
              {spot.hours}
            </span>
          </div>

          <div className="mt-4 flex items-start gap-2.5 rounded-2xl bg-[#FFF9E8] border border-[#FFD43B] p-3.5">
            <Tag className="mt-0.5 h-4 w-4 shrink-0 text-[#E87122]" />
            <div>
              <p className="text-xs font-bold text-[#252525]">{copy.dealHeading}</p>
              <p className="text-xs text-[#4A4A4A] mt-0.5">{spot.dealText}</p>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-xs font-bold text-[#6C6860]">
              {copy.tipPrefix} {spot.authorName}
            </p>
            <p className="mt-1 text-sm italic text-[#252525]">“{spot.communityTip}”</p>
          </div>

          <div className="mt-6 flex items-center gap-3">
            <button
              type="button"
              onClick={() => onToggleSave(spot.id)}
              className={`flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full border-2 border-[#252525] px-4 py-2.5 text-sm font-bold transition-colors cursor-pointer ${
                isSaved
                  ? 'bg-[#FFE5D1] text-[#252525]'
                  : 'bg-white text-[#252525] hover:bg-[#FFF9E8]'
              }`}
            >
              <Heart className={`h-4 w-4 ${isSaved ? 'fill-[#FF8A3D] text-[#FF8A3D]' : ''}`} />
              {isSaved ? copy.savedSpot : copy.saveSpot}
            </button>
            <button
              type="button"
              onClick={() => {
                onClose();
                onGetStarted();
              }}
              className="flex min-h-[44px] flex-1 items-center justify-center rounded-full border-2 border-[#252525] bg-[#FFD43B] px-4 py-2.5 text-sm font-bold text-[#252525] vy-shadow-pop-sm transition-all cursor-pointer"
            >
              {copy.tryBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

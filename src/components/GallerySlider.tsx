import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import type { GalleryItem } from '../types/models';
import { EmptyState } from './EmptyState';
import { SafeImage } from './SafeImage';

interface GallerySliderProps {
  items: GalleryItem[];
}

export function GallerySlider({ items }: GallerySliderProps) {
  const [index, setIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const touchStartX = useRef<number | null>(null);

  useEffect(() => {
    if (index >= items.length) setIndex(0);
  }, [items.length, index]);

  useEffect(() => {
    if (!lightboxOpen || items.length < 1) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setLightboxOpen(false);
      if (event.key === 'ArrowRight') setIndex((current) => (current + 1) % items.length);
      if (event.key === 'ArrowLeft') setIndex((current) => (current - 1 + items.length) % items.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxOpen, items.length]);

  if (items.length === 0) {
    return (
      <EmptyState
        title="গ্যালারিতে এখনো কোনো ছবি প্রকাশিত হয়নি"
        description="অ্যাডমিন ড্যাশবোর্ড থেকে অনুমোদিত ছবি প্রকাশ করলে এখানে দেখা যাবে।"
      />
    );
  }

  const active = items[index] || items[0];
  const prev = () => setIndex((current) => (current - 1 + items.length) % items.length);
  const next = () => setIndex((current) => (current + 1) % items.length);

  return (
    <section className="w-full" aria-label="প্রতিষ্ঠানের ছবির গ্যালারি">
      <div
        className="group relative isolate aspect-[4/3] overflow-hidden rounded-[1.35rem] bg-[#E8F0F8] shadow-[0_16px_45px_rgba(11,29,58,0.12)] sm:aspect-[16/8.5] sm:rounded-[1.75rem]"
        onTouchStart={(event) => {
          touchStartX.current = event.touches[0].clientX;
        }}
        onTouchEnd={(event) => {
          if (touchStartX.current === null) return;
          const delta = event.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(delta) > 45) delta < 0 ? next() : prev();
          touchStartX.current = null;
        }}
      >
        <SafeImage
          src={active.imageUrl}
          alt={active.title}
          fallbackLabel={active.title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#06152D]/90 via-[#06152D]/15 to-transparent" />

        <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-4 text-white sm:p-8">
          <div className="min-w-0 max-w-3xl">
            {active.category && (
              <p className="mb-1.5 font-en text-[10px] font-semibold uppercase tracking-[0.18em] text-[#78D2FF] sm:text-xs">
                {active.category}
              </p>
            )}
            <h2 className="text-lg font-bold leading-snug drop-shadow-sm sm:text-2xl md:text-3xl">
              {active.title}
            </h2>
            {active.caption && (
              <p className="mt-1.5 line-clamp-2 max-w-2xl text-xs leading-relaxed text-white/85 sm:mt-2 sm:text-sm">
                {active.caption}
              </p>
            )}
            <p className="mt-3 font-en text-[10px] font-medium tracking-wide text-white/65 sm:text-xs">
              {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="ছবি বড় করে দেখুন"
            className="mb-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/15 text-white shadow-lg backdrop-blur-md transition hover:bg-white/25 sm:h-12 sm:w-12"
          >
            <Maximize2 className="h-4 w-4 sm:h-5 sm:w-5" />
          </button>
        </div>

        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="আগের ছবি"
              className="absolute left-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/90 text-[#0B1D3A] shadow-lg transition hover:scale-105 hover:bg-white sm:left-5 sm:h-11 sm:w-11"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="পরের ছবি"
              className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/90 text-[#0B1D3A] shadow-lg transition hover:scale-105 hover:bg-white sm:right-5 sm:h-11 sm:w-11"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {items.length > 1 && (
        <div className="mt-4 flex items-center gap-2.5 overflow-x-auto pb-2 sm:mt-5 sm:gap-3" style={{ scrollbarWidth: 'thin' }}>
          {items.map((item, itemIndex) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndex(itemIndex)}
              aria-label={`ছবি ${itemIndex + 1} দেখুন: ${item.title}`}
              aria-pressed={itemIndex === index}
              className={`relative h-[4.1rem] w-[5.7rem] shrink-0 overflow-hidden rounded-xl border-2 bg-[#E8F0F8] transition-all sm:h-[5.2rem] sm:w-[7.4rem] ${
                itemIndex === index
                  ? 'border-[#42B9F5] shadow-[0_0_0_3px_rgba(66,185,245,0.14)]'
                  : 'border-transparent opacity-65 hover:opacity-100'
              }`}
            >
              <SafeImage src={item.imageUrl} alt={item.title} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      )}

      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="পূর্ণ পর্দায় গ্যালারি ছবি"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#061329]/95 p-3 backdrop-blur-sm sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="বন্ধ করুন"
            className="absolute right-4 top-4 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white transition hover:bg-white/20 sm:right-7 sm:top-7"
          >
            <X className="h-5 w-5" />
          </button>
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => { event.stopPropagation(); prev(); }}
                aria-label="আগের ছবি"
                className="absolute left-2 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-6 sm:h-12 sm:w-12"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(event) => { event.stopPropagation(); next(); }}
                aria-label="পরের ছবি"
                className="absolute right-2 top-1/2 z-10 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6 sm:h-12 sm:w-12"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}
          <div className="w-full max-w-6xl text-center" onClick={(event) => event.stopPropagation()}>
            <div className="flex max-h-[78vh] items-center justify-center">
              <SafeImage
                src={active.imageUrl}
                alt={active.title}
                className="max-h-[78vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
              />
            </div>
            <p className="mt-4 text-base font-semibold text-white sm:text-lg">{active.title}</p>
            {active.caption && <p className="mx-auto mt-1 max-w-2xl text-sm text-white/65">{active.caption}</p>}
          </div>
        </div>
      )}
    </section>
  );
}

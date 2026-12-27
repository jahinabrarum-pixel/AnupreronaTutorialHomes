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
    if (!lightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false);
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % items.length);
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + items.length) % items.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, items.length]);

  if (items.length === 0) {
    return (
      <EmptyState
        title="গ্যালারিতে এখনো কোনো ছবি প্রকাশিত হয়নি"
        description="অ্যাডমিন ড্যাশবোর্ড থেকে অনুমোদিত ছবি আপলোড করলে এখানে স্লাইডার ও লাইটবক্সসহ দেখা যাবে।"
      />
    );
  }

  const active = items[index] || items[0];
  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  return (
    <div className="space-y-4">
      <div
        className="relative aspect-16/9 sm:aspect-21/10 rounded-2xl overflow-hidden bg-[#0B1D3A] border border-[#102A56]/10"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const delta = e.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(delta) > 45) {
            if (delta < 0) next();
            else prev();
          }
          touchStartX.current = null;
        }}
      >
        <SafeImage
          src={active.imageUrl}
          alt={active.title}
          fallbackLabel={active.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1D3A]/85 via-[#0B1D3A]/40 to-transparent p-5 sm:p-7 text-white flex items-end justify-between gap-4">
          <div className="min-w-0">
            {active.category && (
              <p className="text-xs text-[#42B9F5] font-medium mb-1">{active.category}</p>
            )}
            <h3 className="text-lg font-bold leading-snug truncate">{active.title}</h3>
            {active.caption && (
              <p className="text-sm text-white/80 line-clamp-2 mt-0.5">{active.caption}</p>
            )}
          </div>
          <button
            type="button"
            onClick={() => setLightboxOpen(true)}
            aria-label="Open full-screen preview"
            className="shrink-0 rounded-lg bg-white/15 hover:bg-white/25 p-2.5 text-white backdrop-blur-xs transition-colors cursor-pointer"
          >
            <Maximize2 className="h-4 w-4" />
          </button>
        </div>

        {items.length > 1 && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous gallery image"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 hover:bg-white p-2 text-[#0B1D3A] shadow cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next gallery image"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 hover:bg-white p-2 text-[#0B1D3A] shadow cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </>
        )}
      </div>

      {/* Indicators & Thumbnails */}
      {items.length > 1 && (
        <div className="flex items-center gap-3 overflow-x-auto pb-1">
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setIndex(idx)}
              aria-label={`View image ${idx + 1}: ${item.title}`}
              className={`relative h-14 w-20 shrink-0 rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                idx === index
                  ? 'border-[#42B9F5] opacity-100'
                  : 'border-transparent opacity-65 hover:opacity-100'
              }`}
            >
              <SafeImage src={item.imageUrl} alt={item.title} />
            </button>
          ))}
        </div>
      )}

      {/* Fullscreen Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Gallery image viewer"
          className="fixed inset-0 z-50 bg-[#0B1D3A]/95 flex items-center justify-center p-4 sm:p-8"
          onClick={() => setLightboxOpen(false)}
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close lightbox"
            className="absolute top-4 right-4 rounded-full bg-white/15 p-2.5 text-white hover:bg-white/25 cursor-pointer"
          >
            <X className="h-6 w-6" />
          </button>
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                aria-label="Previous photo"
                className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white hover:bg-white/25 cursor-pointer"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                aria-label="Next photo"
                className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/15 p-3 text-white hover:bg-white/25 cursor-pointer"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}
          <div className="max-w-5xl w-full text-center" onClick={(e) => e.stopPropagation()}>
            <div className="max-h-[75vh] overflow-hidden rounded-xl inline-block">
              <SafeImage
                src={active.imageUrl}
                alt={active.title}
                className="max-h-[75vh] w-auto object-contain mx-auto"
              />
            </div>
            <p className="mt-4 text-white font-semibold">{active.title}</p>
            {active.caption && <p className="mt-1 text-sm text-white/75">{active.caption}</p>}
          </div>
        </div>
      )}
    </div>
  );
}

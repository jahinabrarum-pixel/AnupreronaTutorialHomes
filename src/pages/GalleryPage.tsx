import { useEffect, useState } from 'react';
import { listGallery } from '../firebase/firestoreService';
import type { GalleryItem } from '../types/models';
import { GallerySlider } from '../components/GallerySlider';

export function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    listGallery(true)
      .then((data) => {
        if (!active) return;
        setItems(data);
      })
      .catch(() => {
        if (active) setItems([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <main className="mx-auto w-full max-w-6xl px-4 py-9 sm:px-6 sm:py-14 lg:px-8">
      <header className="mb-6 sm:mb-9">
        <p className="font-en text-[11px] font-semibold uppercase tracking-[0.2em] text-[#42A9E5]">
          Gallery
        </p>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-3xl font-bold leading-tight text-[#0B1D3A] sm:text-4xl">
              প্রতিষ্ঠানের গ্যালারি
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-7 text-[#536782] sm:text-base">
              আমাদের শিক্ষাকার্যক্রম, আয়োজন ও স্মরণীয় মুহূর্তের ছবিসমূহ।
            </p>
          </div>
          {!loading && items.length > 0 && (
            <span className="font-en inline-flex w-fit items-center rounded-full border border-[#DCE8F3] bg-white px-3 py-1.5 text-xs font-semibold text-[#536782]">
              {items.length} {items.length === 1 ? 'Photo' : 'Photos'}
            </span>
          )}
        </div>
      </header>

      {loading ? (
        <div className="aspect-[4/3] animate-pulse rounded-2xl bg-[#E8F0F8] sm:aspect-[16/9]" />
      ) : (
        <GallerySlider items={items} />
      )}
    </main>
  );
}

import { useEffect, useState } from 'react';
import { listGallery } from '../firebase/firestoreService';
import type { GalleryItem } from '../types/models';
import { GallerySlider } from '../components/GallerySlider';
import { SafeImage } from '../components/SafeImage';

export function GalleryPage() {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    listGallery(true).then((data) => {
      if (!active) return;
      setItems(data);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div data-page="gallery" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
      <div>
        <p className="font-en text-xs font-semibold text-[#102A56]/60 tracking-wider">Gallery</p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-bold text-[#0B1D3A]">
          প্রতিষ্ঠানের গ্যালারি
        </h1>
        <p className="mt-2 text-base text-[#102A56]/75">
          আমাদের শিক্ষাকার্যক্রম ও অনুমোদিত ছবিসমূহের সংগ্রহ।
        </p>
      </div>

      {loading ? (
        <div className="aspect-16/9 rounded-xl bg-white border border-[#102A56]/10 animate-pulse" />
      ) : (
        <>
          <GallerySlider items={items} />
          {items.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 pt-4">
              {items.map((item) => (
                <figure
                  key={item.id}
                  className="rounded-xl bg-white border border-[#102A56]/10 overflow-hidden"
                >
                  <div className="aspect-4/3 overflow-hidden bg-[#EAF6FF]">
                    <SafeImage src={item.imageUrl} alt={item.title} fallbackLabel={item.title} />
                  </div>
                  <figcaption className="p-4">
                    <h2 className="text-sm font-bold text-[#0B1D3A]">{item.title}</h2>
                    {item.caption && (
                      <p className="mt-1 text-xs text-[#102A56]/70 line-clamp-2">{item.caption}</p>
                    )}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}

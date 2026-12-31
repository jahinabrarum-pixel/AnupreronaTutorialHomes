import { useEffect, useState } from 'react';
import { Download, Search } from 'lucide-react';
import { listMaterials } from '../firebase/firestoreService';
import type { StudyMaterial } from '../types/models';
import { CLASS_LEVEL_OPTIONS, MATERIAL_CATEGORIES, MATERIAL_CATEGORY_BN } from '../utils/defaults';
import { sanitizeUrl } from '../utils/validation';
import { EmptyState } from '../components/EmptyState';
import { SafeImage } from '../components/SafeImage';

export function MaterialsPage() {
  const [materials, setMaterials] = useState<StudyMaterial[]>([]);
  const [classFilter, setClassFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [queryText, setQueryText] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let active = true;
    listMaterials(true).then((data) => {
      if (!active) return;
      setMaterials(data);
    }).catch(() => {
      if (active) setLoadError(true);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const filtered = materials.filter((m) => {
    if (classFilter !== 'All' && m.className !== classFilter && m.classId !== classFilter) {
      return false;
    }
    if (categoryFilter !== 'All' && m.category !== categoryFilter) return false;
    if (queryText.trim()) {
      const q = queryText.toLowerCase();
      return (
        m.title.toLowerCase().includes(q) ||
        m.subject.toLowerCase().includes(q) ||
        (m.description || '').toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-8">
        <p className="font-en text-xs font-semibold text-[#102A56]/60 tracking-wider">
          Study Materials
        </p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-bold text-[#0B1D3A]">
          স্টাডি ম্যাটেরিয়ালস
        </h1>
        <p className="mt-2 text-base text-[#102A56]/75">
          Class 6 থেকে Class 10 পর্যন্ত পিডিএফ নোটস, সাজেশন, অনুশীলন প্রশ্ন ও মডেল টেস্ট পেপার।
        </p>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
        <label className="block">
          <span className="sr-only">Filter by class</span>
          <select
            value={classFilter}
            onChange={(e) => setClassFilter(e.target.value)}
            className="w-full rounded-xl border border-[#102A56]/15 bg-white px-4 py-2.5 text-sm text-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#42B9F5]"
          >
            <option value="All">সকল শ্রেণি (All Classes)</option>
            {CLASS_LEVEL_OPTIONS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </label>

        <label className="block">
          <span className="sr-only">Filter by category</span>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full rounded-xl border border-[#102A56]/15 bg-white px-4 py-2.5 text-sm text-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#42B9F5]"
          >
            <option value="All">সকল ধরন (All Categories)</option>
            {MATERIAL_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {MATERIAL_CATEGORY_BN[c] || c}
              </option>
            ))}
          </select>
        </label>

        <label className="relative block">
          <span className="sr-only">Search study materials</span>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#102A56]/45" />
          <input
            type="search"
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder="বিষয় বা শিরোনাম খুঁজুন..."
            className="w-full rounded-xl border border-[#102A56]/15 bg-white py-2.5 pl-9 pr-4 text-sm text-[#0B1D3A] placeholder:text-[#102A56]/45 focus:outline-none focus:ring-2 focus:ring-[#42B9F5]"
          />
        </label>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-72 rounded-2xl bg-white border border-[#102A56]/10 animate-pulse" />
          ))}
        </div>
      ) : loadError ? (
        <EmptyState title="স্টাডি ম্যাটেরিয়ালস লোড করা যায়নি" description="ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।" action={<button type="button" onClick={() => window.location.reload()} className="rounded-lg bg-[#102A56] px-4 py-2.5 text-sm font-semibold text-white">আবার চেষ্টা করুন</button>} />
      ) : filtered.length === 0 ? (
        <EmptyState
          title="কোনো স্টাডি ম্যাটেরিয়ালস পাওয়া যায়নি"
          description="নির্বাচিত ফিল্টার পরিবর্তন করুন অথবা অ্যাডমিন ড্যাশবোর্ড থেকে পিডিএফ নোট ও সাজেশন আপলোড করুন।"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((item) => (
            <article
              key={item.id}
              className="rounded-2xl bg-white border border-[#102A56]/10 overflow-hidden flex flex-col"
            >
              <div className="flex min-h-[220px] max-h-[420px] items-center justify-center overflow-hidden bg-[#EAF6FF] p-2">
                <SafeImage
                  src={item.coverImageUrl}
                  alt={item.title}
                  fallbackLabel={item.subject}
                  className="h-auto max-h-[404px] w-full object-contain"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs text-[#102A56]/60">
                  {item.className || item.classId} · {item.subject} ·{' '}
                  {MATERIAL_CATEGORY_BN[item.category] || item.category}
                </p>
                <h2 className="mt-1.5 text-base font-bold text-[#0B1D3A]">{item.title}</h2>
                {item.description && (
                  <p className="mt-1.5 text-sm leading-relaxed text-[#102A56]/75 line-clamp-3 flex-1">
                    {item.description}
                  </p>
                )}
                <div className="mt-4 pt-3 border-t border-[#102A56]/8 flex items-center justify-between gap-2">
                  <span className="text-xs text-[#102A56]/55 tabular-nums">
                    {item.publicationDate || '—'}
                  </span>
                  {sanitizeUrl(item.fileUrl) ? (
                    <a
                      href={sanitizeUrl(item.fileUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#102A56] hover:text-[#42B9F5]"
                    >
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      ডাউনলোড
                    </a>
                  ) : null}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

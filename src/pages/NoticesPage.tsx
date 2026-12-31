import { useEffect, useState } from 'react';
import { Download, Pin, Search } from 'lucide-react';
import { listNotices } from '../firebase/firestoreService';
import type { Notice } from '../types/models';
import { NOTICE_CATEGORIES, NOTICE_CATEGORY_BN, NOTICE_EMPTY_TEXT } from '../utils/defaults';
import { sanitizeUrl } from '../utils/validation';
import { EmptyState } from '../components/EmptyState';

export function NoticesPage() {
  const [notices, setNotices] = useState<Notice[]>([]);
  const [category, setCategory] = useState<string>('All');
  const [queryText, setQueryText] = useState('');
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let active = true;
    listNotices(true).then((data) => {
      if (!active) return;
      setNotices(data);
    }).catch(() => {
      if (active) setLoadError(true);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const filtered = notices.filter((n) => {
    if (category !== 'All' && n.category !== category) return false;
    if (queryText.trim()) {
      const q = queryText.toLowerCase();
      return (
        n.title.toLowerCase().includes(q) ||
        n.description.toLowerCase().includes(q)
      );
    }
    return true;
  });

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-8">
        <p className="font-en text-xs font-semibold text-[#102A56]/60 tracking-wider">
          Notice Board
        </p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-bold text-[#0B1D3A]">নোটিশ বোর্ড</h1>
        <p className="mt-2 text-base text-[#102A56]/75">
          ভর্তি, পরীক্ষা, ক্লাস ও সাধারণ বিজ্ঞপ্তিসমূহ।
        </p>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap gap-1.5 rounded-xl bg-white p-1.5 border border-[#102A56]/10">
          {['All', ...NOTICE_CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                category === cat
                  ? 'bg-[#102A56] text-white'
                  : 'text-[#102A56]/75 hover:bg-[#EAF6FF]'
              }`}
            >
              {cat === 'All' ? 'সকল নোটিশ' : NOTICE_CATEGORY_BN[cat] || cat}
            </button>
          ))}
        </div>

        <label className="relative block w-full md:w-72">
          <span className="sr-only">Search notices</span>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#102A56]/45" />
          <input
            type="search"
            value={queryText}
            onChange={(e) => setQueryText(e.target.value)}
            placeholder="নোটিশ খুঁজুন..."
            className="w-full rounded-xl border border-[#102A56]/15 bg-white py-2.5 pl-9 pr-4 text-sm text-[#0B1D3A] placeholder:text-[#102A56]/45 focus:outline-none focus:ring-2 focus:ring-[#42B9F5]"
          />
        </label>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 rounded-2xl bg-white border border-[#102A56]/10 animate-pulse" />
          ))}
        </div>
      ) : loadError ? (
        <EmptyState title="নোটিশ লোড করা যায়নি" description="ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।" action={<button type="button" onClick={() => window.location.reload()} className="rounded-lg bg-[#102A56] px-4 py-2.5 text-sm font-semibold text-white">আবার চেষ্টা করুন</button>} />
      ) : filtered.length === 0 ? (
        <EmptyState title={NOTICE_EMPTY_TEXT} />
      ) : (
        <div className="space-y-4">
          {filtered.map((notice) => (
            <article
              key={notice.id}
              className="rounded-2xl bg-white border border-[#102A56]/10 p-6 hover:border-[#42B9F5]/60 transition-colors"
            >
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#102A56]/60">
                {notice.pinned && (
                  <>
                    <span className="inline-flex items-center gap-1 font-semibold text-[#102A56]">
                      <Pin className="h-3.5 w-3.5 text-[#42B9F5]" aria-hidden="true" />
                      গুরুত্বপূর্ণ
                    </span>
                    <span aria-hidden="true">·</span>
                  </>
                )}
                <span>{NOTICE_CATEGORY_BN[notice.category] || notice.category}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{notice.publicationDate}</span>
              </div>
              <h2 className="mt-2 text-xl font-bold text-[#0B1D3A]">{notice.title}</h2>
              <p className="mt-2 text-sm text-[#102A56]/80 leading-relaxed whitespace-pre-line">
                {notice.description}
              </p>
              {sanitizeUrl(notice.attachmentUrl) && (
                <a
                  href={sanitizeUrl(notice.attachmentUrl)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#EAF6FF] px-4 py-2 text-xs font-semibold text-[#0B1D3A] hover:bg-[#dceeff]"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  সংযুক্ত পিডিএফ ডাউনলোড করুন
                </a>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}

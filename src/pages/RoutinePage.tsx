import { useEffect, useState } from 'react';
import { Download, Printer } from 'lucide-react';
import { listRoutines } from '../firebase/firestoreService';
import type { RoutineEntry } from '../types/models';
import { CLASS_LEVEL_OPTIONS, WEEKDAY_BN } from '../utils/defaults';
import { sanitizeUrl } from '../utils/validation';
import { EmptyState } from '../components/EmptyState';

export function RoutinePage() {
  const [selectedClass, setSelectedClass] = useState<string>('Class 6');
  const [routines, setRoutines] = useState<RoutineEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let active = true;
    listRoutines(true).then((data) => {
      if (!active) return;
      setRoutines(data);
    }).catch(() => {
      if (active) setLoadError(true);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const filtered = routines.filter(
    (r) => r.className === selectedClass || r.classId === selectedClass
  );
  const routinePdf = filtered.find((r) => sanitizeUrl(r.pdfUrl))?.pdfUrl;

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="font-en text-xs font-semibold text-[#102A56]/60 tracking-wider">
            Class Routine
          </p>
          <h1 className="mt-1 text-3xl sm:text-4xl font-bold text-[#0B1D3A]">
            সাপ্তাহিক ক্লাস রুটিন
          </h1>
          <p className="mt-2 text-sm text-[#102A56]/75">
            শ্রেণি নির্বাচন করে সাপ্তাহিক সময়সূচি দেখুন, প্রিন্ট করুন অথবা পিডিএফ ডাউনলোড করুন।
          </p>
        </div>

        <div className="no-print flex flex-wrap items-center gap-2.5">
          {routinePdf && sanitizeUrl(routinePdf) && (
            <a
              href={sanitizeUrl(routinePdf)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-[#102A56] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0B1D3A]"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download PDF
            </a>
          )}
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2 rounded-lg border border-[#102A56]/20 bg-white px-4 py-2 text-xs font-semibold text-[#0B1D3A] hover:bg-[#EAF6FF] cursor-pointer"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            Print Routine
          </button>
        </div>
      </div>

      {/* Class Selector */}
      <div
        role="tablist"
        aria-label="Select class"
        className="no-print inline-flex flex-wrap gap-1.5 rounded-xl bg-white p-1.5 border border-[#102A56]/10 mb-8"
      >
        {CLASS_LEVEL_OPTIONS.map((cls) => (
          <button
            key={cls}
            type="button"
            role="tab"
            aria-selected={selectedClass === cls}
            onClick={() => setSelectedClass(cls)}
            className={`font-en px-4 py-2 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
              selectedClass === cls
                ? 'bg-[#102A56] text-white'
                : 'text-[#102A56]/75 hover:bg-[#EAF6FF] hover:text-[#0B1D3A]'
            }`}
          >
            {cls}
          </button>
        ))}
      </div>

      <h2 className="print-only hidden text-xl font-bold mb-4">
        অনুপ্রেরণা টিউটোরিয়াল হোমস — {selectedClass} রুটিন
      </h2>

      {loading ? (
        <div className="h-64 rounded-2xl bg-white border border-[#102A56]/10 animate-pulse" />
      ) : loadError ? (
        <EmptyState title="ক্লাস রুটিন লোড করা যায়নি" description="ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।" action={<button type="button" onClick={() => window.location.reload()} className="rounded-lg bg-[#102A56] px-4 py-2.5 text-sm font-semibold text-white">আবার চেষ্টা করুন</button>} />
      ) : filtered.length === 0 ? (
        <EmptyState
          title={`${selectedClass}-এর জন্য এখনো কোনো রুটিন প্রকাশিত হয়নি`}
          description="অ্যাডমিন ড্যাশবোর্ড থেকে সাপ্তাহিক রুটিন যুক্ত ও প্রকাশ করার পর এখানে দেখা যাবে।"
        />
      ) : (
        <div className="overflow-x-auto rounded-2xl bg-white border border-[#102A56]/10 shadow-xs">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#EAF6FF] text-[#0B1D3A]">
              <tr>
                <th className="px-5 py-3.5 font-semibold whitespace-nowrap">দিন (Day)</th>
                <th className="px-5 py-3.5 font-semibold whitespace-nowrap">সময় (Time)</th>
                <th className="px-5 py-3.5 font-semibold">বিষয় (Subject)</th>
                <th className="px-5 py-3.5 font-semibold">শিক্ষক (Teacher)</th>
                <th className="px-5 py-3.5 font-semibold whitespace-nowrap">কক্ষ (Room)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#102A56]/8">
              {filtered.map((item) => (
                <tr key={item.id} className="hover:bg-[#F7FAFE] transition-colors">
                  <td className="px-5 py-3.5 font-medium text-[#0B1D3A] whitespace-nowrap">
                    {WEEKDAY_BN[item.day] || item.day}
                  </td>
                  <td className="px-5 py-3.5 font-en tabular-nums text-[#102A56]/80 whitespace-nowrap">
                    {item.startTime} – {item.endTime}
                  </td>
                  <td className="px-5 py-3.5 font-semibold text-[#0B1D3A]">{item.subject}</td>
                  <td className="px-5 py-3.5 text-[#102A56]/75">{item.teacherName || '—'}</td>
                  <td className="px-5 py-3.5 text-[#102A56]/70 whitespace-nowrap">
                    {item.room || '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

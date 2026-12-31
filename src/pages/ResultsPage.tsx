import { useEffect, useState } from 'react';
import { Download, FileText, ShieldCheck } from 'lucide-react';
import { listExams, listResults } from '../firebase/firestoreService';
import type { ExamAnnouncement, ResultDocument } from '../types/models';
import { sanitizeUrl } from '../utils/validation';
import { EmptyState } from '../components/EmptyState';

export function ResultsPage() {
  const [exams, setExams] = useState<ExamAnnouncement[]>([]);
  const [results, setResults] = useState<ResultDocument[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let active = true;
    Promise.all([listExams(true), listResults(true)]).then(([e, r]) => {
      if (!active) return;
      setExams(e);
      setResults(r);
    }).catch(() => {
      if (active) setLoadError(true);
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-12">
      <div>
        <p className="font-en text-xs font-semibold text-[#102A56]/60 tracking-wider">
          Exam & Results
        </p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-bold text-[#0B1D3A]">
          পরীক্ষা ও ফলাফল
        </h1>
        <p className="mt-2.5 text-base text-[#102A56]/75 max-w-2xl">
          প্রকাশিত পরীক্ষার ঘোষণা এবং শুধুমাত্র অনুমোদিত পাবলিক ফলাফল বিবরণী।
        </p>
      </div>

      {/* Privacy Notice */}
      <div className="rounded-2xl bg-[#EAF6FF] border border-[#42B9F5]/30 p-5 flex items-start gap-3 text-sm text-[#0B1D3A]">
        <ShieldCheck className="h-5 w-5 shrink-0 text-[#102A56] mt-0.5" aria-hidden="true" />
        <p className="leading-relaxed">
          শিক্ষার্থীদের ব্যক্তিগত গোপনীয়তা রক্ষায় কোনো ব্যক্তিগত রোল নম্বর অনুসন্ধান বা ব্যক্তিগত রেকর্ড এখানে প্রকাশ করা হয় না। শুধুমাত্র কর্তৃপক্ষ কর্তৃক অনুমোদিত পাবলিক ফলাফল নথি এখানে দেখা যাবে।
        </p>
      </div>

      {/* Exam Announcements */}
      <section>
        <h2 className="text-2xl font-bold text-[#0B1D3A] mb-5">পরীক্ষার ঘোষণা (Exam Updates)</h2>
        {loading ? (
          <div className="h-44 rounded-2xl bg-white border border-[#102A56]/10 animate-pulse" />
        ) : loadError ? (
          <EmptyState title="পরীক্ষার তথ্য লোড করা যায়নি" description="ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।" action={<button type="button" onClick={() => window.location.reload()} className="rounded-lg bg-[#102A56] px-4 py-2.5 text-sm font-semibold text-white">আবার চেষ্টা করুন</button>} />
        ) : exams.length === 0 ? (
          <EmptyState
            title="বর্তমানে কোনো নতুন পরীক্ষার ঘোষণা নেই"
            description="পরবর্তী পরীক্ষার তারিখ ও নির্দেশনা প্রকাশিত হলে এখানে দেখানো হবে।"
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {exams.map((exam) => (
              <article
                key={exam.id}
                className="rounded-2xl bg-white border border-[#102A56]/10 p-6 flex flex-col justify-between"
              >
                <div>
                  <p className="text-xs text-[#102A56]/60 tabular-nums">
                    {exam.className || 'সকল শ্রেণি'}
                    {exam.examDate ? ` · ${exam.examDate}` : ''}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-[#0B1D3A]">{exam.title}</h3>
                  <p className="mt-2 text-sm text-[#102A56]/75 leading-relaxed whitespace-pre-line">
                    {exam.description}
                  </p>
                </div>
                {sanitizeUrl(exam.attachmentUrl) && (
                  <a
                    href={sanitizeUrl(exam.attachmentUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#102A56] hover:text-[#42B9F5]"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    সংযুক্তি ডাউনলোড করুন
                  </a>
                )}
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Published Public Result Documents */}
      <section>
        <h2 className="text-2xl font-bold text-[#0B1D3A] mb-5">
          প্রকাশিত ফলাফল (Published Results)
        </h2>
        {loading ? (
          <div className="h-44 rounded-2xl bg-white border border-[#102A56]/10 animate-pulse" />
        ) : loadError ? (
          <EmptyState
            title="ফলাফলের তথ্য লোড করা যায়নি"
            description="ইন্টারনেট সংযোগ পরীক্ষা করে আবার চেষ্টা করুন।"
            action={<button type="button" onClick={() => window.location.reload()} className="rounded-lg bg-[#102A56] px-4 py-2.5 text-sm font-semibold text-white">আবার চেষ্টা করুন</button>}
          />
        ) : results.length === 0 ? (
          <EmptyState
            title="এখনো কোনো পাবলিক ফলাফল প্রকাশিত হয়নি"
            description="অনুমোদিত ফলাফল নথি অ্যাডমিন ড্যাশবোর্ড থেকে যুক্ত করলে এখানে ডাউনলোডের জন্য উপলব্ধ হবে।"
          />
        ) : (
          <div className="rounded-2xl bg-white border border-[#102A56]/10 divide-y divide-[#102A56]/8 overflow-hidden">
            {results.map((res) => (
              <article
                key={res.id}
                className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <p className="text-xs text-[#102A56]/60 tabular-nums">
                    {res.className || 'সকল শ্রেণি'}
                    {res.examTerm ? ` · ${res.examTerm}` : ''} · {res.publicationDate}
                  </p>
                  <h3 className="text-lg font-bold text-[#0B1D3A]">{res.title}</h3>
                  {res.summary && (
                    <p className="text-sm text-[#102A56]/75 max-w-2xl leading-relaxed">
                      {res.summary}
                    </p>
                  )}
                </div>
                {sanitizeUrl(res.fileUrl) ? (
                  <a
                    href={sanitizeUrl(res.fileUrl)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0 inline-flex items-center gap-2 rounded-lg bg-[#102A56] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0B1D3A]"
                  >
                    <FileText className="h-4 w-4" aria-hidden="true" />
                    ফলাফল দেখুন / ডাউনলোড
                  </a>
                ) : null}
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

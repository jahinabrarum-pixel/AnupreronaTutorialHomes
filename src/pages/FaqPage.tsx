import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { listFaqs } from '../firebase/firestoreService';
import type { FaqItem } from '../types/models';
import { EmptyState } from '../components/EmptyState';

export function FaqPage() {
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    listFaqs(true).then((data) => {
      if (!active) return;
      setFaqs(data);
      if (data.length > 0) setOpenId(data[0].id);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div data-page="faq" className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-10">
        <p className="font-en text-xs font-semibold text-[#102A56]/60 tracking-wider">FAQ</p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-bold text-[#0B1D3A]">
          সাধারণ জিজ্ঞাসা (FAQ)
        </h1>
        <p className="mt-2.5 text-base text-[#102A56]/75">
          ভর্তি, শ্রেণি কার্যক্রম ও রুটিন সম্পর্কিত সাধারণ প্রশ্ন ও উত্তর।
        </p>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-16 rounded-xl bg-white border border-[#102A56]/10 animate-pulse" />
          ))}
        </div>
      ) : faqs.length === 0 ? (
        <EmptyState
          title="এখনো কোনো প্রশ্নোত্তর প্রকাশিত হয়নি"
          description="অ্যাডমিন ড্যাশবোর্ড থেকে প্রশ্ন ও উত্তর যুক্ত করার পর এখানে প্রদর্শিত হবে।"
        />
      ) : (
        <div className="rounded-xl bg-white border border-[#102A56]/10 divide-y divide-[#102A56]/8 overflow-hidden">
          {faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left hover:bg-[#F7FAFE] transition-colors cursor-pointer"
                >
                  <span className="text-base font-bold text-[#0B1D3A]">{faq.question}</span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#102A56]/60 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-[#102A56]/80 leading-relaxed whitespace-pre-line">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-xl px-6 py-24 text-center">
      <p className="font-en text-6xl font-bold text-[#102A56]/20 tabular-nums">404</p>
      <h1 className="mt-4 text-2xl sm:text-3xl font-bold text-[#0B1D3A]">
        পৃষ্ঠাটি খুঁজে পাওয়া যায়নি
      </h1>
      <p className="mt-3 text-sm text-[#102A56]/70">
        আপনি যে লিংকে প্রবেশ করেছেন সেটি পরিবর্তিত বা সরিয়ে নেওয়া হতে পারে।
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[#102A56] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0B1D3A]"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        হোম পেজে ফিরে যান
      </Link>
    </div>
  );
}

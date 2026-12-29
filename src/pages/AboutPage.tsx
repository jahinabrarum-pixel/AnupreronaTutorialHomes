import { Link } from 'react-router-dom';
import { MapPin, Phone } from 'lucide-react';
import { useSite } from '../firebase/useSite';
import { ASSETS } from '../utils/defaults';
import { SafeImage } from '../components/SafeImage';

export function AboutPage() {
  const { settings, about } = useSite();

  return (
    <div data-page="about" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-10">
        <p className="font-en text-xs font-semibold text-[#102A56]/60 tracking-wider">About Us</p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-bold text-[#0B1D3A]">
          আমাদের সম্পর্কে
        </h1>
      </div>

      {/* Split Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        <div className="lg:col-span-5">
          <div className="h-full min-h-[300px] rounded-xl overflow-hidden border border-[#102A56]/10 bg-[#EAF6FF]">
            <SafeImage
              src={about.imageUrl || ASSETS.aboutPhoto}
              alt={settings.institutionName}
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <section className="rounded-xl bg-white border border-[#102A56]/10 p-6 sm:p-7">
            <h2 className="text-xl font-bold text-[#0B1D3A]">পরিচিতি (Introduction)</h2>
            <p className="mt-3 text-base text-[#102A56]/80 leading-relaxed whitespace-pre-line">
              {about.introduction}
            </p>
          </section>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <section className="rounded-xl bg-white border border-[#102A56]/10 p-6">
              <h2 className="text-lg font-bold text-[#0B1D3A]">লক্ষ্য (Mission)</h2>
              <p className="mt-2.5 text-sm text-[#102A56]/80 leading-relaxed whitespace-pre-line">
                {about.mission}
              </p>
            </section>
            <section className="rounded-xl bg-white border border-[#102A56]/10 p-6">
              <h2 className="text-lg font-bold text-[#0B1D3A]">উদ্দেশ্য (Vision)</h2>
              <p className="mt-2.5 text-sm text-[#102A56]/80 leading-relaxed whitespace-pre-line">
                {about.vision}
              </p>
            </section>
          </div>

          <section className="rounded-xl bg-white border border-[#102A56]/10 p-6 sm:p-7">
            <h2 className="text-xl font-bold text-[#0B1D3A]">
              শিক্ষাদান পদ্ধতি (Teaching Approach)
            </h2>
            <p className="mt-3 text-base text-[#102A56]/80 leading-relaxed whitespace-pre-line">
              {about.teachingApproach}
            </p>
          </section>

          <div className="rounded-xl bg-[#EAF6FF] border border-[#42B9F5]/30 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1.5 text-sm text-[#0B1D3A]">
              <p className="flex items-center gap-2 font-medium">
                <MapPin className="h-4 w-4 text-[#102A56] shrink-0" aria-hidden="true" />
                {settings.address}
              </p>
              <p className="flex items-center gap-2 font-en font-semibold tabular-nums">
                <Phone className="h-4 w-4 text-[#102A56] shrink-0" aria-hidden="true" />
                {settings.phone}
              </p>
            </div>
            <Link
              to="/admission"
              className="shrink-0 inline-flex justify-center rounded-xl bg-[#102A56] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B1D3A]"
            >
              ভর্তি অনুসন্ধান
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

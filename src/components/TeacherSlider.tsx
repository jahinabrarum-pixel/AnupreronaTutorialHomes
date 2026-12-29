import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { AcademicClass, Teacher } from '../types/models';
import { SafeImage } from './SafeImage';
import { EmptyState } from './EmptyState';

interface TeacherSliderProps {
  teachers: Teacher[];
  classes: AcademicClass[];
  onSelect: (teacher: Teacher) => void;
}

export function TeacherSlider({ teachers, classes, onSelect }: TeacherSliderProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);

  if (teachers.length === 0) {
    return (
      <EmptyState
        title="শিক্ষকদের তালিকা এখনো প্রকাশিত হয়নি"
        description="অ্যাডমিন ড্যাশবোর্ড থেকে যাচাইকৃত শিক্ষকদের তথ্য যুক্ত করার সাথে সাথে এখানে প্রদর্শিত হবে।"
      />
    );
  }

  const scrollByAmount = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>('[data-teacher-card]');
    const distance = card ? card.getBoundingClientRect().width + 20 : el.clientWidth;
    el.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-between gap-3 mb-5">
        <p className="text-sm text-[#102A56]/60">শিক্ষকের বিস্তারিত জানতে কার্ডে চাপ দিন</p>
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => scrollByAmount(-1)}
            aria-label="Previous teachers"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#102A56]/12 bg-white text-[#102A56] shadow-sm hover:bg-[#EAF6FF] hover:border-[#42B9F5]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#42B9F5] transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount(1)}
            aria-label="Next teachers"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#102A56]/12 bg-white text-[#102A56] shadow-sm hover:bg-[#EAF6FF] hover:border-[#42B9F5]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#42B9F5] transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        aria-label="শিক্ষক তালিকা"
        className="teacher-slider flex gap-5 overflow-x-auto pb-5 snap-x snap-mandatory scroll-smooth"
      >
        {teachers.map((teacher) => {
          const taught = (teacher.classIds || [])
            .map((id) => classes.find((c) => c.id === id || c.name === id)?.name || id)
            .slice(0, 3)
            .join(', ');

          return (
            <button
              key={teacher.id}
              data-teacher-card
              type="button"
              onClick={() => onSelect(teacher)}
              className="group text-left snap-start shrink-0 w-[min(82vw,340px)] sm:w-[290px] rounded-3xl border border-[#102A56]/10 bg-white overflow-hidden shadow-[0_8px_28px_rgba(11,29,58,0.05)] hover:border-[#42B9F5]/60 hover:shadow-[0_16px_38px_rgba(11,29,58,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#42B9F5] transition-all cursor-pointer"
            >
              <div className="relative aspect-[4/3] bg-[#EAF6FF] overflow-hidden">
                <SafeImage
                  src={teacher.photoUrl}
                  alt={teacher.name}
                  fallbackLabel={teacher.name}
                  className="w-full h-full object-cover object-center group-hover:scale-[1.035] transition-transform duration-500"
                />
                <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0B1D3A]/35 to-transparent pointer-events-none" />
              </div>
              <div className="p-5 sm:p-5 min-h-[168px] flex flex-col">
                <h3 className="text-lg font-bold text-[#0B1D3A] leading-snug line-clamp-1">{teacher.name}</h3>
                <p className="mt-1.5 text-sm font-medium text-[#24608C] line-clamp-2 min-h-10">
                  {teacher.subject}{taught ? ` · ${taught}` : ''}
                </p>
                {teacher.shortIntro && (
                  <p className="mt-3 text-sm text-[#102A56]/70 line-clamp-2 leading-relaxed">
                    {teacher.shortIntro}
                  </p>
                )}
                <span className="mt-auto pt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#0B1D3A]">
                  প্রোফাইল দেখুন <span aria-hidden="true" className="text-[#159BD7]">→</span>
                </span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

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
    el.scrollBy({ left: direction * Math.max(280, el.clientWidth * 0.7), behavior: 'smooth' });
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-end gap-2 mb-4">
        <button
          type="button"
          onClick={() => scrollByAmount(-1)}
          aria-label="Previous teachers"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#102A56]/15 bg-white text-[#102A56] hover:bg-[#EAF6FF] transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
        <button
          type="button"
          onClick={() => scrollByAmount(1)}
          aria-label="Next teachers"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#102A56]/15 bg-white text-[#102A56] hover:bg-[#EAF6FF] transition-colors cursor-pointer"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      <div
        ref={scrollerRef}
        className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory scroll-smooth"
        style={{ scrollbarWidth: 'thin' }}
      >
        {teachers.map((teacher) => {
          const taught = (teacher.classIds || [])
            .map((id) => classes.find((c) => c.id === id || c.name === id)?.name || id)
            .slice(0, 3)
            .join(', ');

          return (
            <button
              key={teacher.id}
              type="button"
              onClick={() => onSelect(teacher)}
              className="group text-left snap-start shrink-0 w-[265px] sm:w-[290px] rounded-2xl border border-[#102A56]/10 bg-white overflow-hidden hover:border-[#42B9F5]/60 hover:shadow-md transition-all cursor-pointer"
            >
              <div className="aspect-4/3 bg-[#EAF6FF] overflow-hidden">
                <SafeImage
                  src={teacher.photoUrl}
                  alt={teacher.name}
                  fallbackLabel={teacher.name}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-5">
                <h3 className="text-base font-bold text-[#0B1D3A] leading-snug">{teacher.name}</h3>
                <p className="mt-1 text-xs text-[#102A56]/65">
                  {teacher.subject}
                  {taught ? ` · ${taught}` : ''}
                </p>
                {teacher.shortIntro && (
                  <p className="mt-2.5 text-sm text-[#102A56]/75 line-clamp-2 leading-relaxed">
                    {teacher.shortIntro}
                  </p>
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

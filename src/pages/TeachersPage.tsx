import { useEffect, useState } from 'react';
import { listClasses, listTeachers } from '../firebase/firestoreService';
import type { AcademicClass, Teacher } from '../types/models';
import { EmptyState } from '../components/EmptyState';
import { SafeImage } from '../components/SafeImage';
import { TeacherDetailModal } from '../components/TeacherDetailModal';

export function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [classes, setClasses] = useState<AcademicClass[]>([]);
  const [selected, setSelected] = useState<Teacher | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([listTeachers(true), listClasses(true)]).then(([t, c]) => {
      if (!active) return;
      setTeachers(t);
      setClasses(c);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
      <div className="mb-8 sm:mb-10">
        <p className="font-en text-xs font-semibold text-[#102A56]/60 tracking-wider">Our Teachers</p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-bold leading-tight text-[#0B1D3A]">
          আমাদের শিক্ষকমণ্ডলী
        </h1>
        <p className="mt-2.5 text-base text-[#102A56]/75 max-w-2xl">
          প্রতিটি শিক্ষকের প্রোফাইলে ক্লিক করে তাঁদের বিষয়, যোগ্যতা ও অভিজ্ঞতা সম্পর্কে জানুন।
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-80 rounded-3xl bg-white border border-[#102A56]/10 shadow-sm animate-pulse" />
          ))}
        </div>
      ) : teachers.length === 0 ? (
        <EmptyState
          title="বর্তমানে কোনো শিক্ষকের প্রোফাইল প্রকাশিত হয়নি"
          description="অ্যাডমিন ড্যাশবোর্ড থেকে যাচাইকৃত শিক্ষকদের তথ্য ও ছবি যুক্ত করলে এখানে প্রদর্শিত হবে।"
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {teachers.map((teacher) => {
            const taught = (teacher.classIds || [])
              .map((id) => classes.find((c) => c.id === id || c.name === id)?.name || id)
              .join(', ');
            return (
              <button
                key={teacher.id}
                type="button"
                onClick={() => setSelected(teacher)}
                className="group text-left rounded-3xl bg-white border border-[#102A56]/10 overflow-hidden shadow-[0_8px_28px_rgba(11,29,58,0.05)] hover:border-[#42B9F5]/60 hover:shadow-[0_16px_38px_rgba(11,29,58,0.12)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#42B9F5] transition-all cursor-pointer"
              >
                <div className="aspect-[4/3] bg-[#EAF6FF] overflow-hidden">
                  <SafeImage
                    src={teacher.photoUrl}
                    alt={teacher.name}
                    fallbackLabel={teacher.name}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h2 className="text-lg font-bold text-[#0B1D3A]">{teacher.name}</h2>
                  <p className="mt-1.5 text-sm font-medium text-[#24608C] line-clamp-2">
                    {teacher.subject}
                    {taught ? ` · ${taught}` : ''}
                  </p>
                  {teacher.shortIntro && (
                    <p className="mt-3 text-sm text-[#102A56]/70 leading-relaxed line-clamp-2">
                      {teacher.shortIntro}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      <TeacherDetailModal
        teacher={selected}
        classes={classes}
        onClose={() => setSelected(null)}
      />
    </div>
  );
}

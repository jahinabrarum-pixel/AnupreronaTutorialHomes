import { useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  listClasses,
  listExams,
  listMaterials,
  listNotices,
  listRoutines,
  listTeachers,
} from '../firebase/firestoreService';
import type {
  AcademicClass,
  ExamAnnouncement,
  Notice,
  RoutineEntry,
  StudyMaterial,
  Teacher,
} from '../types/models';
import { DEFAULT_CLASS_TEMPLATES } from '../utils/defaults';
import { ClassDetailModal } from '../components/ClassDetailModal';
import { SafeImage } from '../components/SafeImage';

export function ClassesPage() {
  const [classes, setClasses] = useState<AcademicClass[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [routines, setRoutines] = useState<RoutineEntry[]>([]);
  const [exams, setExams] = useState<ExamAnnouncement[]>([]);
  const [materials, setMaterials] = useState<StudyMaterial[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [selected, setSelected] = useState<AcademicClass | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    Promise.all([
      listClasses(true),
      listTeachers(true),
      listRoutines(true),
      listExams(true),
      listMaterials(true),
      listNotices(true),
    ]).then(([c, t, r, e, m, n]) => {
      if (!active) return;
      setClasses(c);
      setTeachers(t);
      setRoutines(r);
      setExams(e);
      setMaterials(m);
      setNotices(n);
      setLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const displayClasses: AcademicClass[] =
    classes.length > 0
      ? classes
      : DEFAULT_CLASS_TEMPLATES.map((tpl, idx) => ({ ...tpl, id: `class-${idx + 6}` }));

  return (
    <div data-page="classes" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-10">
        <p className="font-en text-xs font-semibold text-[#102A56]/60 tracking-wider">Our Classes</p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-bold text-[#0B1D3A]">
          আমাদের শ্রেণিসমূহ
        </h1>
        <p className="mt-2.5 text-base text-[#102A56]/75 max-w-2xl">
          Class 6 থেকে Class 10 পর্যন্ত প্রতিটি শ্রেণির বিস্তারিত বিষয়, রুটিন, শিক্ষক ও স্টাডি ম্যাটেরিয়ালস দেখতে যেকোনো কার্ডে ক্লিক করুন।
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="h-80 rounded-2xl bg-white border border-[#102A56]/10 animate-pulse" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayClasses.map((cls) => (
            <button
              key={cls.id}
              type="button"
              onClick={() => setSelected(cls)}
              className="group text-left rounded-xl bg-white border border-[#102A56]/10 overflow-hidden hover:border-[#42B9F5]/70 hover:shadow-lg transition-all flex flex-col cursor-pointer"
            >
              <div className="aspect-[5/3] overflow-hidden bg-[#EAF6FF]">
                <SafeImage
                  src={cls.imageUrl}
                  alt={cls.name}
                  fallbackLabel={cls.banglaName}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-5 sm:p-6 flex-1 flex flex-col">
                <p className="font-en text-xs font-medium text-[#102A56]/60">{cls.name}</p>
                <h2 className="mt-1 text-xl font-bold text-[#0B1D3A]">{cls.banglaName}</h2>
                <p className="mt-2 text-sm text-[#102A56]/75 leading-relaxed flex-1">
                  {cls.description}
                </p>
                {cls.subjects && cls.subjects.length > 0 && (
                  <p className="mt-3 text-xs text-[#102A56]/60 truncate">
                    বিষয়সমূহ: {cls.subjects.join(', ')}
                  </p>
                )}
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#102A56]">
                  View Details
                  <ArrowRight className="h-4 w-4 text-[#42B9F5]" aria-hidden="true" />
                </span>
              </div>
            </button>
          ))}
        </div>
      )}

      <ClassDetailModal
        selectedClass={selected}
        onClose={() => setSelected(null)}
        teachers={teachers}
        routines={routines}
        exams={exams}
        materials={materials}
        notices={notices}
      />
    </div>
  );
}

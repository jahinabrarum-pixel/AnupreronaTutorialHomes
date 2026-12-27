import { Link } from 'react-router-dom';
import { BookOpen, CalendarDays, FileText, GraduationCap, Bell, Users } from 'lucide-react';
import type {
  AcademicClass,
  ExamAnnouncement,
  Notice,
  RoutineEntry,
  StudyMaterial,
  Teacher,
} from '../types/models';
import { WEEKDAY_BN } from '../utils/defaults';
import { sanitizeUrl } from '../utils/validation';
import { Modal } from './Modal';
import { SafeImage } from './SafeImage';

interface ClassDetailModalProps {
  selectedClass: AcademicClass | null;
  onClose: () => void;
  teachers: Teacher[];
  routines: RoutineEntry[];
  exams: ExamAnnouncement[];
  materials: StudyMaterial[];
  notices: Notice[];
}

export function ClassDetailModal({
  selectedClass,
  onClose,
  teachers,
  routines,
  exams,
  materials,
  notices,
}: ClassDetailModalProps) {
  if (!selectedClass) return null;

  const classTeachers = teachers.filter(
    (t) =>
      (selectedClass.teacherIds || []).includes(t.id) ||
      (t.classIds || []).includes(selectedClass.id) ||
      (t.classIds || []).includes(selectedClass.name)
  );
  const classRoutines = routines.filter(
    (r) => r.classId === selectedClass.id || r.className === selectedClass.name
  );
  const classExams = exams.filter(
    (e) => e.classId === selectedClass.id || e.className === selectedClass.name || !e.classId
  );
  const classMaterials = materials.filter(
    (m) => m.classId === selectedClass.id || m.className === selectedClass.name
  );
  const classNotices = notices.filter(
    (n) => n.category === 'Class Notice' || n.category === 'Examination Notice'
  ).slice(0, 3);

  return (
    <Modal
      open={Boolean(selectedClass)}
      onClose={onClose}
      title={`${selectedClass.banglaName} · ${selectedClass.name}`}
      subtitle="শ্রেণির বিস্তারিত তথ্য, বিষয়, রুটিন ও উপকরণ"
      size="xl"
    >
      <div className="space-y-7">
        {/* Header visual & introduction */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-5 items-center">
          <div className="sm:col-span-2 aspect-4/3 rounded-xl overflow-hidden bg-[#EAF6FF]">
            <SafeImage
              src={selectedClass.imageUrl}
              alt={selectedClass.name}
              fallbackLabel={selectedClass.banglaName}
            />
          </div>
          <div className="sm:col-span-3 space-y-2">
            <h3 className="text-base font-bold text-[#0B1D3A]">শ্রেণি পরিচিতি</h3>
            <p className="text-sm text-[#102A56]/80 leading-relaxed">
              {selectedClass.popupIntro || selectedClass.description}
            </p>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                to={`/admission?class=${encodeURIComponent(selectedClass.name)}`}
                onClick={onClose}
                className="inline-flex items-center rounded-lg bg-[#102A56] px-4 py-2 text-xs font-medium text-white hover:bg-[#0B1D3A]"
              >
                এই শ্রেণিতে ভর্তি অনুসন্ধান
              </Link>
              <Link
                to="/routine"
                onClick={onClose}
                className="inline-flex items-center rounded-lg border border-[#102A56]/15 px-4 py-2 text-xs font-medium text-[#102A56] hover:bg-[#EAF6FF]"
              >
                পূর্ণ রুটিন দেখুন
              </Link>
            </div>
          </div>
        </div>

        {/* Subjects */}
        <section>
          <h4 className="flex items-center gap-2 text-sm font-bold text-[#0B1D3A] mb-2.5">
            <BookOpen className="h-4 w-4 text-[#42B9F5]" aria-hidden="true" />
            বিষয়সমূহ (Subjects)
          </h4>
          {selectedClass.subjects && selectedClass.subjects.length > 0 ? (
            <p className="text-sm text-[#102A56]/80 leading-relaxed bg-[#F7FAFE] rounded-xl p-4 border border-[#102A56]/8">
              {selectedClass.subjects.join(' · ')}
            </p>
          ) : (
            <p className="text-sm text-[#102A56]/60 bg-[#F7FAFE] rounded-xl p-4 border border-[#102A56]/8">
              বিষয়সমূহের তালিকা অ্যাডমিন ড্যাশবোর্ড থেকে শীঘ্রই যুক্ত করা হবে।
            </p>
          )}
        </section>

        {/* Teachers */}
        <section>
          <h4 className="flex items-center gap-2 text-sm font-bold text-[#0B1D3A] mb-2.5">
            <Users className="h-4 w-4 text-[#42B9F5]" aria-hidden="true" />
            নির্ধারিত শিক্ষকবৃন্দ (Teachers)
          </h4>
          {classTeachers.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {classTeachers.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center gap-3 rounded-xl border border-[#102A56]/10 p-3 bg-white"
                >
                  <div className="h-11 w-11 rounded-lg overflow-hidden shrink-0">
                    <SafeImage src={t.photoUrl} alt={t.name} fallbackLabel={t.name} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-[#0B1D3A] truncate">{t.name}</p>
                    <p className="text-xs text-[#102A56]/65 truncate">{t.subject}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-[#102A56]/60 bg-[#F7FAFE] rounded-xl p-4 border border-[#102A56]/8">
              এই শ্রেণির শিক্ষকদের তথ্য এখনো যুক্ত করা হয়নি।
            </p>
          )}
        </section>

        {/* Routine */}
        <section>
          <h4 className="flex items-center gap-2 text-sm font-bold text-[#0B1D3A] mb-2.5">
            <CalendarDays className="h-4 w-4 text-[#42B9F5]" aria-hidden="true" />
            ক্লাস রুটিন (Class Routine)
          </h4>
          {classRoutines.length > 0 ? (
            <div className="overflow-x-auto rounded-xl border border-[#102A56]/10">
              <table className="w-full text-left text-xs">
                <thead className="bg-[#EAF6FF] text-[#0B1D3A]">
                  <tr>
                    <th className="px-3 py-2 font-semibold">দিন</th>
                    <th className="px-3 py-2 font-semibold">বিষয়</th>
                    <th className="px-3 py-2 font-semibold">সময়</th>
                    <th className="px-3 py-2 font-semibold">শিক্ষক</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#102A56]/8">
                  {classRoutines.slice(0, 8).map((r) => (
                    <tr key={r.id}>
                      <td className="px-3 py-2 whitespace-nowrap">{WEEKDAY_BN[r.day] || r.day}</td>
                      <td className="px-3 py-2 font-medium text-[#0B1D3A]">{r.subject}</td>
                      <td className="px-3 py-2 tabular-nums whitespace-nowrap">
                        {r.startTime} – {r.endTime}
                      </td>
                      <td className="px-3 py-2 text-[#102A56]/70">{r.teacherName || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="text-sm text-[#102A56]/60 bg-[#F7FAFE] rounded-xl p-4 border border-[#102A56]/8">
              এই শ্রেণির রুটিন এখনো প্রকাশিত হয়নি।
            </p>
          )}
        </section>

        {/* Exam Info */}
        <section>
          <h4 className="flex items-center gap-2 text-sm font-bold text-[#0B1D3A] mb-2.5">
            <GraduationCap className="h-4 w-4 text-[#42B9F5]" aria-hidden="true" />
            পরীক্ষা সংক্রান্ত তথ্য (Exam Information)
          </h4>
          <p className="text-sm text-[#102A56]/80 leading-relaxed mb-2">
            {selectedClass.examInfo || 'পরীক্ষা সংক্রান্ত তথ্য প্রকাশের পর এখানে দেখানো হবে।'}
          </p>
          {classExams.length > 0 && (
            <ul className="space-y-1.5 text-sm">
              {classExams.slice(0, 3).map((e) => (
                <li key={e.id} className="text-[#102A56]/80">
                  <span className="font-semibold text-[#0B1D3A]">{e.title}</span>
                  {e.examDate && <span className="text-[#102A56]/55"> · {e.examDate}</span>}
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Study Materials */}
        <section>
          <h4 className="flex items-center gap-2 text-sm font-bold text-[#0B1D3A] mb-2.5">
            <FileText className="h-4 w-4 text-[#42B9F5]" aria-hidden="true" />
            স্টাডি ম্যাটেরিয়ালস (Study Materials)
          </h4>
          {classMaterials.length > 0 ? (
            <ul className="space-y-2">
              {classMaterials.slice(0, 4).map((m) => (
                <li
                  key={m.id}
                  className="flex items-center justify-between gap-3 rounded-lg bg-[#F7FAFE] px-3.5 py-2.5 border border-[#102A56]/8 text-sm"
                >
                  <span className="truncate font-medium text-[#0B1D3A]">
                    {m.title} <span className="font-normal text-[#102A56]/55">· {m.subject}</span>
                  </span>
                  {sanitizeUrl(m.fileUrl) ? (
                    <a
                      href={sanitizeUrl(m.fileUrl)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-[#102A56] hover:text-[#42B9F5] shrink-0"
                    >
                      ডাউনলোড
                    </a>
                  ) : null}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-sm text-[#102A56]/60 bg-[#F7FAFE] rounded-xl p-4 border border-[#102A56]/8">
              এই শ্রেণির স্টাডি ম্যাটেরিয়ালস এখনো যুক্ত হয়নি।
            </p>
          )}
        </section>

        {/* Related Notices */}
        {classNotices.length > 0 && (
          <section>
            <h4 className="flex items-center gap-2 text-sm font-bold text-[#0B1D3A] mb-2.5">
              <Bell className="h-4 w-4 text-[#42B9F5]" aria-hidden="true" />
              সংশ্লিষ্ট নোটিশসমূহ (Related Notices)
            </h4>
            <ul className="space-y-2">
              {classNotices.map((n) => (
                <li
                  key={n.id}
                  className="text-sm text-[#102A56]/80 border-b border-[#102A56]/8 pb-2 last:border-0"
                >
                  <p className="font-semibold text-[#0B1D3A]">{n.title}</p>
                  <p className="text-xs text-[#102A56]/55 mt-0.5 tabular-nums">{n.publicationDate}</p>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </Modal>
  );
}

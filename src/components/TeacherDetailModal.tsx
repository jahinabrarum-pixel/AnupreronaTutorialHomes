import type { AcademicClass, Teacher } from '../types/models';
import { Modal } from './Modal';
import { SafeImage } from './SafeImage';

interface TeacherDetailModalProps {
  teacher: Teacher | null;
  classes: AcademicClass[];
  onClose: () => void;
}

export function TeacherDetailModal({ teacher, classes, onClose }: TeacherDetailModalProps) {
  if (!teacher) return null;

  const classLabels = (teacher.classIds || [])
    .map((id) => {
      const found = classes.find((c) => c.id === id || c.name === id);
      return found ? `${found.banglaName} (${found.name})` : id;
    })
    .filter(Boolean);

  const details = [
    { label: 'শিক্ষাগত যোগ্যতা', value: teacher.qualification },
    { label: 'অভিজ্ঞতা', value: teacher.experience },
    { label: 'পাঠদানকৃত শ্রেণি', value: classLabels.join(' · ') },
  ].filter((item) => item.value);

  return (
    <Modal
      open={Boolean(teacher)}
      onClose={onClose}
      title={teacher.name}
      subtitle={teacher.subject}
      size="lg"
    >
      <div className="space-y-6 sm:space-y-7">
        <div className="flex flex-col sm:flex-row gap-5 sm:gap-6 items-center sm:items-start">
          <div className="w-40 h-40 sm:w-44 sm:h-44 rounded-3xl overflow-hidden shrink-0 bg-[#EAF6FF] ring-4 ring-[#EAF6FF] shadow-sm">
            <SafeImage
              src={teacher.photoUrl}
              alt={teacher.name}
              fallbackLabel={teacher.name}
              className="w-full h-full object-cover object-center"
            />
          </div>
          <div className="w-full grid grid-cols-1 gap-3">
            {details.map((item) => (
              <div key={item.label} className="rounded-2xl bg-[#F5F9FE] border border-[#102A56]/[0.06] px-4 py-3">
                <p className="text-xs font-medium text-[#102A56]/55">{item.label}</p>
                <p className="mt-1 text-sm sm:text-base font-semibold text-[#0B1D3A] leading-relaxed">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {(teacher.biography || teacher.shortIntro) && (
          <div className="border-t border-[#102A56]/10 pt-5 sm:pt-6">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-1 w-8 rounded-full bg-[#42B9F5]" />
              <h4 className="text-base font-bold text-[#0B1D3A]">শিক্ষক পরিচিতি</h4>
            </div>
            <p className="text-[15px] text-[#102A56]/80 leading-[1.9] whitespace-pre-line">
              {teacher.biography || teacher.shortIntro}
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
}

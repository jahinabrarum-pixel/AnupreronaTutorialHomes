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

  return (
    <Modal
      open={Boolean(teacher)}
      onClose={onClose}
      title={teacher.name}
      subtitle={teacher.subject}
      size="lg"
    >
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row gap-5 items-start">
          <div className="h-36 w-36 rounded-2xl overflow-hidden shrink-0 bg-[#EAF6FF] border border-[#102A56]/10">
            <SafeImage src={teacher.photoUrl} alt={teacher.name} fallbackLabel={teacher.name} />
          </div>
          <div className="space-y-2.5 text-sm">
            {teacher.qualification && (
              <div>
                <p className="text-xs text-[#102A56]/55">শিক্ষাগত যোগ্যতা (Qualification)</p>
                <p className="font-semibold text-[#0B1D3A]">{teacher.qualification}</p>
              </div>
            )}
            {teacher.experience && (
              <div>
                <p className="text-xs text-[#102A56]/55">অভিজ্ঞতা (Experience)</p>
                <p className="font-semibold text-[#0B1D3A]">{teacher.experience}</p>
              </div>
            )}
            {classLabels.length > 0 && (
              <div>
                <p className="text-xs text-[#102A56]/55">পাঠদানকৃত শ্রেণি (Classes Taught)</p>
                <p className="text-[#102A56]/85">{classLabels.join(' · ')}</p>
              </div>
            )}
          </div>
        </div>

        {(teacher.biography || teacher.shortIntro) && (
          <div className="border-t border-[#102A56]/10 pt-5">
            <h4 className="text-sm font-bold text-[#0B1D3A] mb-2">সংক্ষিপ্ত পরিচিতি</h4>
            <p className="text-sm text-[#102A56]/80 leading-relaxed whitespace-pre-line">
              {teacher.biography || teacher.shortIntro}
            </p>
          </div>
        )}
      </div>
    </Modal>
  );
}

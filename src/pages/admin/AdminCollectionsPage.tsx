import { useCallback } from 'react';
import {
  initializeDefaultClasses,
  listClasses,
  listExams,
  listFaqs,
  listGallery,
  listMaterials,
  listNotices,
  listResults,
  listRoutines,
  listTeachers,
  listTestimonials,
} from '../../firebase/firestoreService';
import {
  CLASS_LEVEL_OPTIONS,
  MATERIAL_CATEGORIES,
  NOTICE_CATEGORIES,
  WEEKDAYS,
} from '../../utils/defaults';
import { CrudManager } from '../../components/admin/CrudManager';
import { useToast } from '../../components/Toast';

export function AdminClassesPage() {
  const { showToast } = useToast();
  const load = useCallback(() => listClasses(false), []);

  return (
    <CrudManager
      collectionName="classes"
      title="Class Management"
      singularLabel="Class"
      description="Manage Class 6–10 profiles, subjects, popup content, and display order."
      loadItems={load}
      getTitle={(item) => `${item.name} (${item.banglaName})`}
      extraHeaderAction={
        <button
          type="button"
          onClick={async () => {
            const count = await initializeDefaultClasses();
            showToast(
              'success',
              count > 0 ? `Created ${count} default classes.` : 'Classes already exist.'
            );
            window.location.reload();
          }}
          className="font-en rounded-lg border border-[#102A56]/20 bg-white px-3.5 py-2.5 text-xs font-semibold text-[#0B1D3A] hover:bg-[#EAF6FF] cursor-pointer"
        >
          Init Class 6–10
        </button>
      }
      fields={[
        { key: 'name', label: 'Class Name (English)', type: 'text', required: true, placeholder: 'Class 6' },
        { key: 'banglaName', label: 'Class Name (Bengali)', type: 'text', required: true, placeholder: 'ষষ্ঠ শ্রেণি' },
        { key: 'level', label: 'Level', type: 'select', options: ['6', '7', '8', '9', '10'], defaultValue: '6' },
        { key: 'description', label: 'Short Description', type: 'textarea', required: true },
        { key: 'popupIntro', label: 'Popup Introduction', type: 'textarea' },
        { key: 'examInfo', label: 'Exam Information', type: 'textarea' },
        { key: 'subjects', label: 'Subjects (comma-separated)', type: 'list', helperText: 'Example: Bangla, English, Mathematics, Science' },
        { key: 'teacherIds', label: 'Assigned Teacher IDs (comma-separated)', type: 'list' },
        { key: 'imageUrl', label: 'Class Image', type: 'image', folder: 'classes' },
        { key: 'order', label: 'Display Order', type: 'number', defaultValue: 1 },
        { key: 'published', label: 'Published', type: 'checkbox', defaultValue: true },
      ]}
      columns={[
        { label: 'Order', render: (c) => String(c.order ?? 0) },
        { label: 'Class', render: (c) => `${c.name} · ${c.banglaName}` },
        { label: 'Subjects', render: (c) => (c.subjects || []).join(', ') || '—' },
        { label: 'Status', render: (c) => (c.published ? 'Published' : 'Draft') },
      ]}
    />
  );
}

export function AdminTeachersPage() {
  const load = useCallback(() => listTeachers(false), []);
  return (
    <CrudManager
      collectionName="teachers"
      title="Teacher Management"
      singularLabel="Teacher"
      description="Add only genuine, verified teacher profiles and photos."
      loadItems={load}
      getTitle={(t) => t.name}
      fields={[
        { key: 'name', label: 'Full Name', type: 'text', required: true },
        { key: 'subject', label: 'Subject', type: 'text', required: true },
        { key: 'qualification', label: 'Qualification', type: 'text' },
        { key: 'experience', label: 'Experience', type: 'text' },
        { key: 'classIds', label: 'Classes Taught (comma-separated)', type: 'list', helperText: 'Example: Class 6, Class 7, Class 8' },
        { key: 'shortIntro', label: 'Short Introduction', type: 'textarea' },
        { key: 'biography', label: 'Full Biography', type: 'textarea' },
        { key: 'photoUrl', label: 'Profile Photo', type: 'image', folder: 'teachers' },
        { key: 'order', label: 'Display Order', type: 'number', defaultValue: 1 },
        { key: 'published', label: 'Published', type: 'checkbox', defaultValue: true },
      ]}
      columns={[
        { label: 'Order', render: (t) => String(t.order ?? 0) },
        { label: 'Name', render: (t) => t.name },
        { label: 'Subject', render: (t) => t.subject },
        { label: 'Status', render: (t) => (t.published ? 'Published' : 'Hidden') },
      ]}
    />
  );
}

export function AdminRoutinePage() {
  const load = useCallback(() => listRoutines(false), []);
  return (
    <CrudManager
      collectionName="routines"
      title="Routine Management"
      singularLabel="Routine Entry"
      description="Manage weekly class timetable entries and optional routine PDF downloads."
      loadItems={load}
      getTitle={(r) => `${r.className || r.classId} ${r.day} ${r.subject}`}
      fields={[
        { key: 'classId', label: 'Class', type: 'select', required: true, options: [...CLASS_LEVEL_OPTIONS], defaultValue: 'Class 6' },
        { key: 'className', label: 'Class Label', type: 'select', options: [...CLASS_LEVEL_OPTIONS], defaultValue: 'Class 6' },
        { key: 'day', label: 'Day', type: 'select', required: true, options: [...WEEKDAYS], defaultValue: 'Saturday' },
        { key: 'subject', label: 'Subject', type: 'text', required: true },
        { key: 'startTime', label: 'Start Time', type: 'text', required: true, placeholder: '09:00 AM' },
        { key: 'endTime', label: 'End Time', type: 'text', required: true, placeholder: '10:00 AM' },
        { key: 'teacherName', label: 'Teacher Name', type: 'text' },
        { key: 'room', label: 'Room', type: 'text' },
        { key: 'pdfUrl', label: 'Routine PDF (optional)', type: 'file', folder: 'routine' },
        { key: 'order', label: 'Display Order', type: 'number', defaultValue: 1 },
        { key: 'published', label: 'Published', type: 'checkbox', defaultValue: true },
      ]}
      columns={[
        { label: 'Class', render: (r) => r.className || r.classId },
        { label: 'Day', render: (r) => r.day },
        { label: 'Time', render: (r) => `${r.startTime} – ${r.endTime}` },
        { label: 'Subject', render: (r) => r.subject },
        { label: 'Status', render: (r) => (r.published ? 'Published' : 'Draft') },
      ]}
    />
  );
}

export function AdminExamsPage() {
  const load = useCallback(() => listExams(false), []);
  return (
    <CrudManager
      collectionName="exams"
      title="Exam Management"
      singularLabel="Exam Announcement"
      loadItems={load}
      getTitle={(e) => e.title}
      fields={[
        { key: 'title', label: 'Exam Title', type: 'text', required: true },
        { key: 'classId', label: 'Class (optional)', type: 'select', options: [...CLASS_LEVEL_OPTIONS] },
        { key: 'className', label: 'Class Label (optional)', type: 'select', options: [...CLASS_LEVEL_OPTIONS] },
        { key: 'examDate', label: 'Exam Date', type: 'date' },
        { key: 'description', label: 'Description', type: 'textarea', required: true },
        { key: 'attachmentUrl', label: 'Attachment (PDF/Image)', type: 'file', folder: 'notices' },
        { key: 'published', label: 'Published', type: 'checkbox', defaultValue: true },
      ]}
      columns={[
        { label: 'Title', render: (e) => e.title },
        { label: 'Class', render: (e) => e.className || 'All' },
        { label: 'Date', render: (e) => e.examDate || '—' },
        { label: 'Status', render: (e) => (e.published ? 'Published' : 'Draft') },
      ]}
    />
  );
}

export function AdminResultsPage() {
  const load = useCallback(() => listResults(false), []);
  return (
    <CrudManager
      collectionName="results"
      title="Results Management"
      singularLabel="Public Result Document"
      description="Only publish explicitly approved public result summaries/PDFs. Never expose private student records."
      loadItems={load}
      getTitle={(r) => r.title}
      fields={[
        { key: 'title', label: 'Result Title', type: 'text', required: true },
        { key: 'classId', label: 'Class (optional)', type: 'select', options: [...CLASS_LEVEL_OPTIONS] },
        { key: 'className', label: 'Class Label (optional)', type: 'select', options: [...CLASS_LEVEL_OPTIONS] },
        { key: 'examTerm', label: 'Exam Term', type: 'text' },
        { key: 'summary', label: 'Public Summary', type: 'textarea' },
        { key: 'fileUrl', label: 'Result PDF Document', type: 'file', folder: 'results' },
        { key: 'publicationDate', label: 'Publication Date', type: 'date', required: true },
        { key: 'published', label: 'Published', type: 'checkbox', defaultValue: false },
      ]}
      columns={[
        { label: 'Title', render: (r) => r.title },
        { label: 'Class', render: (r) => r.className || 'All' },
        { label: 'Date', render: (r) => r.publicationDate },
        { label: 'Status', render: (r) => (r.published ? 'Published' : 'Draft') },
      ]}
    />
  );
}

export function AdminNoticesPage() {
  const load = useCallback(() => listNotices(false), []);
  return (
    <CrudManager
      collectionName="notices"
      title="Notice Management"
      singularLabel="Notice"
      loadItems={load}
      getTitle={(n) => n.title}
      fields={[
        { key: 'title', label: 'Notice Title', type: 'text', required: true },
        { key: 'category', label: 'Category', type: 'select', required: true, options: [...NOTICE_CATEGORIES], defaultValue: 'General Notice' },
        { key: 'description', label: 'Notice Details', type: 'textarea', required: true },
        { key: 'publicationDate', label: 'Publication Date', type: 'date', required: true },
        { key: 'attachmentUrl', label: 'PDF Attachment (optional)', type: 'file', folder: 'notices' },
        { key: 'pinned', label: 'Pin Important Notice', type: 'checkbox', defaultValue: false },
        { key: 'published', label: 'Published', type: 'checkbox', defaultValue: true },
      ]}
      columns={[
        { label: 'Title', render: (n) => `${n.pinned ? '[Pinned] ' : ''}${n.title}` },
        { label: 'Category', render: (n) => n.category },
        { label: 'Date', render: (n) => n.publicationDate },
        { label: 'Status', render: (n) => (n.published ? 'Published' : 'Draft') },
      ]}
    />
  );
}

export function AdminMaterialsPage() {
  const load = useCallback(() => listMaterials(false), []);
  return (
    <CrudManager
      collectionName="studyMaterials"
      title="Study Materials"
      singularLabel="Material"
      loadItems={load}
      getTitle={(m) => m.title}
      fields={[
        { key: 'title', label: 'Title', type: 'text', required: true },
        { key: 'classId', label: 'Class', type: 'select', required: true, options: [...CLASS_LEVEL_OPTIONS], defaultValue: 'Class 6' },
        { key: 'className', label: 'Class Label', type: 'select', options: [...CLASS_LEVEL_OPTIONS], defaultValue: 'Class 6' },
        { key: 'subject', label: 'Subject', type: 'text', required: true },
        { key: 'category', label: 'Category', type: 'select', required: true, options: [...MATERIAL_CATEGORIES], defaultValue: 'PDF Notes' },
        { key: 'description', label: 'Description', type: 'textarea' },
        { key: 'fileUrl', label: 'PDF / File', type: 'file', folder: 'study-materials' },
        { key: 'coverImageUrl', label: 'Cover Image (optional)', type: 'image', folder: 'study-materials' },
        { key: 'publicationDate', label: 'Publication Date', type: 'date' },
        { key: 'published', label: 'Published', type: 'checkbox', defaultValue: true },
      ]}
      columns={[
        { label: 'Title', render: (m) => m.title },
        { label: 'Class', render: (m) => m.className || m.classId },
        { label: 'Category', render: (m) => m.category },
        { label: 'Status', render: (m) => (m.published ? 'Published' : 'Draft') },
      ]}
    />
  );
}

export function AdminGalleryPage() {
  const load = useCallback(() => listGallery(false), []);
  return (
    <CrudManager
      collectionName="gallery"
      title="Gallery Management"
      singularLabel="Gallery Image"
      loadItems={load}
      getTitle={(g) => g.title}
      fields={[
        { key: 'title', label: 'Image Title', type: 'text', required: true },
        { key: 'category', label: 'Category', type: 'text', placeholder: 'Campus / Events / Study' },
        { key: 'caption', label: 'Caption', type: 'textarea' },
        { key: 'imageUrl', label: 'Image', type: 'image', required: true, folder: 'gallery' },
        { key: 'order', label: 'Display Order', type: 'number', defaultValue: 1 },
        { key: 'published', label: 'Published', type: 'checkbox', defaultValue: true },
      ]}
      columns={[
        { label: 'Order', render: (g) => String(g.order ?? 0) },
        { label: 'Title', render: (g) => g.title },
        { label: 'Category', render: (g) => g.category || '—' },
        { label: 'Status', render: (g) => (g.published ? 'Published' : 'Hidden') },
      ]}
    />
  );
}

export function AdminTestimonialsPage() {
  const load = useCallback(() => listTestimonials(false), []);
  return (
    <CrudManager
      collectionName="testimonials"
      title="Testimonials"
      singularLabel="Testimonial"
      description="Only publish genuine, approved testimonials from real students or guardians."
      loadItems={load}
      getTitle={(t) => t.name}
      fields={[
        { key: 'name', label: 'Student / Guardian Name', type: 'text', required: true },
        { key: 'role', label: 'Role (e.g. Guardian, Class 9 Student)', type: 'text' },
        { key: 'quote', label: 'Approved Testimonial Text', type: 'textarea', required: true },
        { key: 'photoUrl', label: 'Approved Photo (optional)', type: 'image', folder: 'testimonials' },
        { key: 'order', label: 'Display Order', type: 'number', defaultValue: 1 },
        { key: 'published', label: 'Published', type: 'checkbox', defaultValue: true },
      ]}
      columns={[
        { label: 'Name', render: (t) => t.name },
        { label: 'Role', render: (t) => t.role || '—' },
        { label: 'Status', render: (t) => (t.published ? 'Published' : 'Draft') },
      ]}
    />
  );
}

export function AdminFaqPage() {
  const load = useCallback(() => listFaqs(false), []);
  return (
    <CrudManager
      collectionName="faqs"
      title="FAQ Management"
      singularLabel="FAQ"
      loadItems={load}
      getTitle={(f) => f.question}
      fields={[
        { key: 'question', label: 'Question', type: 'text', required: true },
        { key: 'answer', label: 'Answer', type: 'textarea', required: true },
        { key: 'order', label: 'Display Order', type: 'number', defaultValue: 1 },
        { key: 'published', label: 'Published', type: 'checkbox', defaultValue: true },
      ]}
      columns={[
        { label: 'Order', render: (f) => String(f.order ?? 0) },
        { label: 'Question', render: (f) => f.question },
        { label: 'Status', render: (f) => (f.published ? 'Published' : 'Hidden') },
      ]}
    />
  );
}

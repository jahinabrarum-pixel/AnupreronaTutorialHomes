export type ClassLevel = '6' | '7' | '8' | '9' | '10';

export type NoticeCategory =
  | 'Admission Notice'
  | 'Examination Notice'
  | 'Class Notice'
  | 'General Notice';

export type MaterialCategory =
  | 'PDF Notes'
  | 'Chapter-wise Suggestions'
  | 'Practice Questions'
  | 'Model Test Papers'
  | 'Learning Resources';

export type InquiryStatus = 'pending' | 'contacted' | 'completed';
export type MessageStatus = 'unread' | 'read' | 'replied';

export interface SiteSettings {
  institutionName: string;
  englishName: string;
  logoUrl: string;
  phone: string;
  whatsapp: string;
  address: string;
  facebookUrl: string;
  email: string;
  footerText: string;
  seoTitle: string;
  seoDescription: string;
  mapsUrl: string;
}

export interface QuickInfoItem {
  title: string;
  description: string;
  href: string;
}

export interface WhyChooseUsItem {
  title: string;
  description: string;
}

export interface HomepageSections {
  quickInfo: boolean;
  about: boolean;
  classes: boolean;
  whyChooseUs: boolean;
  teachers: boolean;
  notices: boolean;
  exams: boolean;
  gallery: boolean;
  testimonials: boolean;
  facebook: boolean;
  contact: boolean;
}

export interface HomepageConfig {
  heroHeadline: string;
  heroTagline: string;
  heroDescription: string;
  heroImageUrl: string;
  primaryButtonText: string;
  secondaryButtonText: string;
  quickInfo: QuickInfoItem[];
  whyChooseUs: WhyChooseUsItem[];
  sections: HomepageSections;
}

export interface AboutContent {
  introduction: string;
  mission: string;
  vision: string;
  teachingApproach: string;
  imageUrl: string;
}

export interface AcademicClass {
  id: string;
  name: string;
  banglaName: string;
  level: ClassLevel;
  description: string;
  popupIntro: string;
  examInfo: string;
  imageUrl: string;
  subjects: string[];
  teacherIds: string[];
  published: boolean;
  order: number;
}

export interface Teacher {
  id: string;
  name: string;
  subject: string;
  qualification: string;
  experience: string;
  shortIntro: string;
  biography: string;
  photoUrl: string;
  classIds: string[];
  published: boolean;
  order: number;
}

export interface RoutineEntry {
  id: string;
  classId: string;
  className: string;
  day: string;
  subject: string;
  startTime: string;
  endTime: string;
  teacherName: string;
  room: string;
  pdfUrl: string;
  published: boolean;
  order: number;
}

export interface ExamAnnouncement {
  id: string;
  title: string;
  classId: string;
  className: string;
  examDate: string;
  description: string;
  attachmentUrl: string;
  published: boolean;
}

export interface ResultDocument {
  id: string;
  title: string;
  classId: string;
  className: string;
  examTerm: string;
  summary: string;
  fileUrl: string;
  publicationDate: string;
  published: boolean;
}

export interface Notice {
  id: string;
  title: string;
  description: string;
  category: NoticeCategory;
  attachmentUrl: string;
  publicationDate: string;
  pinned: boolean;
  published: boolean;
}

export interface StudyMaterial {
  id: string;
  title: string;
  description: string;
  classId: string;
  className: string;
  subject: string;
  category: MaterialCategory;
  fileUrl: string;
  coverImageUrl: string;
  publicationDate: string;
  published: boolean;
}

export interface GalleryItem {
  id: string;
  title: string;
  caption: string;
  imageUrl: string;
  category: string;
  published: boolean;
  order: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  photoUrl: string;
  published: boolean;
  order: number;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  order: number;
  published: boolean;
}

export interface AdmissionInquiry {
  id: string;
  studentName: string;
  guardianName: string;
  phone: string;
  className: string;
  address: string;
  message: string;
  status: InquiryStatus;
  createdAt?: { seconds: number; nanoseconds: number } | string;
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  message: string;
  status: MessageStatus;
  createdAt?: { seconds: number; nanoseconds: number } | string;
}

export interface AdminUser {
  id: string;
  email: string;
  displayName: string;
  role: 'admin';
}

export interface ActivityLog {
  id: string;
  action: string;
  entityType: string;
  entityTitle: string;
  actorEmail: string;
  createdAt?: { seconds: number; nanoseconds: number } | string;
}

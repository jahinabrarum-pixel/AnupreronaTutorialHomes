import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import type {
  AboutContent,
  AcademicClass,
  ActivityLog,
  AdminUser,
  AdmissionInquiry,
  ContactMessage,
  ExamAnnouncement,
  FaqItem,
  GalleryItem,
  HomepageConfig,
  InquiryStatus,
  MessageStatus,
  Notice,
  ResultDocument,
  RoutineEntry,
  SiteSettings,
  StudyMaterial,
  Teacher,
  Testimonial,
} from '../types/models';
import {
  DEFAULT_ABOUT_CONTENT,
  DEFAULT_CLASS_TEMPLATES,
  DEFAULT_HOMEPAGE_CONFIG,
  DEFAULT_SITE_SETTINGS,
} from '../utils/defaults';
import { sortRoutineEntries } from '../utils/validation';
import { auth, db, handleFirestoreError, OperationType } from './config';

// Singleton Docs
export async function getSiteSettings(): Promise<SiteSettings> {
  const path = 'siteSettings/main';
  try {
    const snap = await getDoc(doc(db, 'siteSettings', 'main'));
    if (!snap.exists()) return DEFAULT_SITE_SETTINGS;
    return { ...DEFAULT_SITE_SETTINGS, ...(snap.data() as Partial<SiteSettings>) };
  } catch {
    return DEFAULT_SITE_SETTINGS;
  }
}

export async function saveSiteSettings(data: SiteSettings): Promise<void> {
  const path = 'siteSettings/main';
  try {
    await setDoc(doc(db, 'siteSettings', 'main'), {
      ...data,
      updatedAt: serverTimestamp(),
    });
    await logActivity('Updated site settings', 'settings', data.englishName);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function getHomepageConfig(): Promise<HomepageConfig> {
  try {
    const snap = await getDoc(doc(db, 'homepage', 'main'));
    if (!snap.exists()) return DEFAULT_HOMEPAGE_CONFIG;
    const raw = snap.data() as Partial<HomepageConfig>;
    return {
      ...DEFAULT_HOMEPAGE_CONFIG,
      ...raw,
      sections: { ...DEFAULT_HOMEPAGE_CONFIG.sections, ...(raw.sections || {}) },
    };
  } catch {
    return DEFAULT_HOMEPAGE_CONFIG;
  }
}

export async function saveHomepageConfig(data: HomepageConfig): Promise<void> {
  const path = 'homepage/main';
  try {
    await setDoc(doc(db, 'homepage', 'main'), {
      ...data,
      updatedAt: serverTimestamp(),
    });
    await logActivity('Updated homepage settings', 'homepage', data.heroTagline);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function getAboutContent(): Promise<AboutContent> {
  try {
    const snap = await getDoc(doc(db, 'about', 'main'));
    if (!snap.exists()) return DEFAULT_ABOUT_CONTENT;
    return { ...DEFAULT_ABOUT_CONTENT, ...(snap.data() as Partial<AboutContent>) };
  } catch {
    return DEFAULT_ABOUT_CONTENT;
  }
}

export async function saveAboutContent(data: AboutContent): Promise<void> {
  const path = 'about/main';
  try {
    await setDoc(doc(db, 'about', 'main'), {
      ...data,
      updatedAt: serverTimestamp(),
    });
    await logActivity('Updated About page content', 'about', 'About Us');
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

// Generic published/all fetch helpers
async function fetchCollection<T extends { id: string }>(
  name: string,
  publishedOnly: boolean,
  maxItems = 100
): Promise<T[]> {
  try {
    const ref = collection(db, name);
    const q = publishedOnly
      ? query(ref, where('published', '==', true), limit(maxItems))
      : query(ref, limit(maxItems));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<T, 'id'>) }) as T);
  } catch (error) {
    if (!publishedOnly) {
      handleFirestoreError(error, OperationType.LIST, name);
    }
    return [];
  }
}

export async function listClasses(publishedOnly = true): Promise<AcademicClass[]> {
  const items = await fetchCollection<AcademicClass>('classes', publishedOnly, 20);
  return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export async function listTeachers(publishedOnly = true): Promise<Teacher[]> {
  const items = await fetchCollection<Teacher>('teachers', publishedOnly, 50);
  return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export async function listRoutines(publishedOnly = true): Promise<RoutineEntry[]> {
  const items = await fetchCollection<RoutineEntry>('routines', publishedOnly, 150);
  return sortRoutineEntries(items);
}

export async function listExams(publishedOnly = true): Promise<ExamAnnouncement[]> {
  const items = await fetchCollection<ExamAnnouncement>('exams', publishedOnly, 50);
  return items.sort((a, b) => (b.examDate || '').localeCompare(a.examDate || ''));
}

export async function listResults(publishedOnly = true): Promise<ResultDocument[]> {
  const items = await fetchCollection<ResultDocument>('results', publishedOnly, 50);
  return items.sort((a, b) => (b.publicationDate || '').localeCompare(a.publicationDate || ''));
}

export async function listNotices(publishedOnly = true): Promise<Notice[]> {
  const items = await fetchCollection<Notice>('notices', publishedOnly, 60);
  return items.sort((a, b) => {
    if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
    return (b.publicationDate || '').localeCompare(a.publicationDate || '');
  });
}

export async function listMaterials(publishedOnly = true): Promise<StudyMaterial[]> {
  const items = await fetchCollection<StudyMaterial>('studyMaterials', publishedOnly, 100);
  return items.sort((a, b) => (b.publicationDate || '').localeCompare(a.publicationDate || ''));
}

export async function listGallery(publishedOnly = true): Promise<GalleryItem[]> {
  const items = await fetchCollection<GalleryItem>('gallery', publishedOnly, 60);
  return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export async function listTestimonials(publishedOnly = true): Promise<Testimonial[]> {
  const items = await fetchCollection<Testimonial>('testimonials', publishedOnly, 40);
  return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

export async function listFaqs(publishedOnly = true): Promise<FaqItem[]> {
  const items = await fetchCollection<FaqItem>('faqs', publishedOnly, 60);
  return items.sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

// Generic Admin CRUD
export async function createRecord<T extends Record<string, unknown>>(
  collectionName: string,
  payload: T,
  entityTitle: string
): Promise<string> {
  try {
    const docRef = await addDoc(collection(db, collectionName), {
      ...payload,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    await logActivity(`Created ${collectionName}`, collectionName, entityTitle);
    return docRef.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, collectionName);
  }
}

export async function updateRecord<T extends Record<string, unknown>>(
  collectionName: string,
  id: string,
  payload: T,
  entityTitle: string
): Promise<void> {
  const path = `${collectionName}/${id}`;
  try {
    await updateDoc(doc(db, collectionName, id), {
      ...payload,
      updatedAt: serverTimestamp(),
    });
    await logActivity(`Updated ${collectionName}`, collectionName, entityTitle);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteRecord(
  collectionName: string,
  id: string,
  entityTitle: string
): Promise<void> {
  const path = `${collectionName}/${id}`;
  try {
    await deleteDoc(doc(db, collectionName, id));
    await logActivity(`Deleted ${collectionName}`, collectionName, entityTitle);
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}

// Public Inquiry & Contact Submissions (strictly validated create-only for visitors)
export async function submitAdmissionInquiry(payload: {
  studentName: string;
  guardianName: string;
  phone: string;
  className: string;
  address: string;
  message: string;
}): Promise<string> {
  const path = 'admissionInquiries';
  try {
    const ref = await addDoc(collection(db, path), {
      studentName: payload.studentName.trim(),
      guardianName: payload.guardianName.trim(),
      phone: payload.phone.trim(),
      className: payload.className.trim(),
      address: payload.address.trim(),
      message: payload.message.trim(),
      status: 'pending',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

export async function submitContactMessage(payload: {
  name: string;
  phone: string;
  message: string;
}): Promise<string> {
  const path = 'contactMessages';
  try {
    const ref = await addDoc(collection(db, path), {
      name: payload.name.trim(),
      phone: payload.phone.trim(),
      message: payload.message.trim(),
      status: 'unread',
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    });
    return ref.id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, path);
  }
}

// Admin-only Private Collections
export async function listAdmissionInquiries(): Promise<AdmissionInquiry[]> {
  const path = 'admissionInquiries';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<AdmissionInquiry, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateInquiryStatus(
  id: string,
  status: InquiryStatus,
  studentName: string
): Promise<void> {
  await updateRecord('admissionInquiries', id, { status }, `${studentName} (${status})`);
}

export async function listContactMessages(): Promise<ContactMessage[]> {
  const path = 'contactMessages';
  try {
    const q = query(collection(db, path), orderBy('createdAt', 'desc'), limit(100));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({
      id: d.id,
      ...(d.data() as Omit<ContactMessage, 'id'>),
    }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function updateMessageStatus(
  id: string,
  status: MessageStatus,
  senderName: string
): Promise<void> {
  await updateRecord('contactMessages', id, { status }, `${senderName} (${status})`);
}

// Admins Registry
export async function listAdmins(): Promise<AdminUser[]> {
  const path = 'admins';
  try {
    const snap = await getDocs(query(collection(db, path), limit(30)));
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<AdminUser, 'id'>) }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, path);
  }
}

export async function addAdminByUid(uid: string, email: string, displayName: string): Promise<void> {
  const path = `admins/${uid}`;
  try {
    await setDoc(doc(db, 'admins', uid), {
      email: email.trim(),
      displayName: displayName.trim(),
      role: 'admin',
      createdAt: serverTimestamp(),
    });
    await logActivity('Added admin user', 'admins', email);
  } catch (error) {
    handleFirestoreError(error, OperationType.WRITE, path);
  }
}

export async function removeAdminByUid(uid: string, email: string): Promise<void> {
  await deleteRecord('admins', uid, email);
}

// Activity Logs
export async function logActivity(
  action: string,
  entityType: string,
  entityTitle: string
): Promise<void> {
  const actorEmail = auth.currentUser?.email || 'admin';
  try {
    await addDoc(collection(db, 'activityLogs'), {
      action: action.slice(0, 160),
      entityType: entityType.slice(0, 80),
      entityTitle: (entityTitle || '').slice(0, 200),
      actorEmail: actorEmail.slice(0, 160),
      createdAt: serverTimestamp(),
    });
  } catch {
    // Logging should never block primary admin save
  }
}

export async function listRecentActivity(maxItems = 12): Promise<ActivityLog[]> {
  try {
    const q = query(collection(db, 'activityLogs'), orderBy('createdAt', 'desc'), limit(maxItems));
    const snap = await getDocs(q);
    return snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<ActivityLog, 'id'>) }));
  } catch {
    return [];
  }
}

// Dashboard real Firebase counts using getCountFromServer
export interface DashboardCounts {
  classes: number;
  teachers: number;
  publishedNotices: number;
  materials: number;
  gallery: number;
  pendingInquiries: number;
  unreadMessages: number;
}

export async function getDashboardCounts(): Promise<DashboardCounts> {
  const safeCount = async (q: ReturnType<typeof query> | ReturnType<typeof collection>) => {
    try {
      const snap = await getCountFromServer(q);
      return snap.data().count;
    } catch {
      return 0;
    }
  };

  const [
    classes,
    teachers,
    publishedNotices,
    materials,
    gallery,
    pendingInquiries,
    unreadMessages,
  ] = await Promise.all([
    safeCount(collection(db, 'classes')),
    safeCount(collection(db, 'teachers')),
    safeCount(query(collection(db, 'notices'), where('published', '==', true))),
    safeCount(collection(db, 'studyMaterials')),
    safeCount(collection(db, 'gallery')),
    safeCount(query(collection(db, 'admissionInquiries'), where('status', '==', 'pending'))),
    safeCount(query(collection(db, 'contactMessages'), where('status', '==', 'unread'))),
  ]);

  return {
    classes,
    teachers,
    publishedNotices,
    materials,
    gallery,
    pendingInquiries,
    unreadMessages,
  };
}

// Explicit Admin Action: initialize default Class 6–10 structure (never runs automatically)
export async function initializeDefaultClasses(): Promise<number> {
  const existing = await listClasses(false);
  if (existing.length > 0) return 0;

  let created = 0;
  for (const template of DEFAULT_CLASS_TEMPLATES) {
    await createRecord('classes', { ...template }, template.name);
    created += 1;
  }
  return created;
}

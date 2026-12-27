export interface AdmissionFormInput {
  studentName: string;
  guardianName: string;
  phone: string;
  className: string;
  address: string;
  message: string;
}

export interface ContactFormInput {
  name: string;
  phone: string;
  message: string;
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;

const DAY_ORDER: Record<string, number> = {
  Saturday: 0,
  Sunday: 1,
  Monday: 2,
  Tuesday: 3,
  Wednesday: 4,
  Thursday: 5,
  Friday: 6,
};

export function isMediaRef(raw: string | undefined | null): boolean {
  if (!raw) return false;
  return /^media:\/\/[a-zA-Z0-9_-]+$/.test(raw.trim());
}

export function getMediaId(raw: string | undefined | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  const match = /^media:\/\/([a-zA-Z0-9_-]+)$/.exec(trimmed);
  return match ? match[1] : null;
}

export function sanitizeUrl(raw: string | undefined | null): string {
  if (!raw) return '';
  const trimmed = raw.trim();
  if (!trimmed) return '';
  if (trimmed.startsWith('/src/assets/images/')) return trimmed;
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
    return '';
  } catch {
    return '';
  }
}

export function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/[\s\-()+]/g, '');
  return digits.length >= 7 && digits.length <= 15 && /^\d+$/.test(digits);
}

export function validateAdmissionForm(
  input: AdmissionFormInput
): ValidationErrors<AdmissionFormInput> {
  const errors: ValidationErrors<AdmissionFormInput> = {};

  if (!input.studentName.trim()) {
    errors.studentName = 'শিক্ষার্থীর নাম লিখুন।';
  } else if (input.studentName.trim().length > 120) {
    errors.studentName = 'শিক্ষার্থীর নাম ১২০ অক্ষরের মধ্যে রাখুন।';
  }

  if (!input.guardianName.trim()) {
    errors.guardianName = 'অভিভাবকের নাম লিখুন।';
  } else if (input.guardianName.trim().length > 120) {
    errors.guardianName = 'অভিভাবকের নাম ১২০ অক্ষরের মধ্যে রাখুন।';
  }

  if (!input.phone.trim()) {
    errors.phone = 'ফোন নম্বর লিখুন।';
  } else if (!isValidPhone(input.phone)) {
    errors.phone = 'সঠিক ফোন নম্বর দিন (যেমন: 01647-600638)।';
  }

  if (!input.className.trim()) {
    errors.className = 'শ্রেণি নির্বাচন করুন।';
  }

  if (!input.address.trim()) {
    errors.address = 'ঠিকানা লিখুন।';
  } else if (input.address.trim().length < 2) {
    errors.address = 'সঠিক ঠিকানা লিখুন।';
  } else if (input.address.trim().length > 300) {
    errors.address = 'ঠিকানা ৩০০ অক্ষরের মধ্যে রাখুন।';
  }

  if (input.message.length > 1500) {
    errors.message = 'অতিরিক্ত বার্তা ১৫০০ অক্ষরের মধ্যে রাখুন।';
  }

  return errors;
}

export function validateContactForm(
  input: ContactFormInput
): ValidationErrors<ContactFormInput> {
  const errors: ValidationErrors<ContactFormInput> = {};

  if (!input.name.trim()) {
    errors.name = 'আপনার নাম লিখুন।';
  } else if (input.name.trim().length > 120) {
    errors.name = 'নাম ১২০ অক্ষরের মধ্যে রাখুন।';
  }

  if (!input.phone.trim()) {
    errors.phone = 'ফোন নম্বর লিখুন।';
  } else if (!isValidPhone(input.phone)) {
    errors.phone = 'সঠিক ফোন নম্বর দিন।';
  }

  if (!input.message.trim()) {
    errors.message = 'আপনার বার্তা লিখুন।';
  } else if (input.message.trim().length < 2) {
    errors.message = 'বার্তাটি আরেকটু বিস্তারিত লিখুন।';
  } else if (input.message.trim().length > 2000) {
    errors.message = 'বার্তা ২০০০ অক্ষরের মধ্যে রাখুন।';
  }

  return errors;
}

export function buildAdmissionWhatsAppMessage(input: AdmissionFormInput): string {
  const lines = [
    'আসসালামু আলাইকুম,',
    'অনুপ্রেরণা টিউটোরিয়াল হোমস-এ ভর্তির বিষয়ে জানতে চাই।',
    '',
    `শিক্ষার্থীর নাম: ${input.studentName.trim()}`,
    `অভিভাবকের নাম: ${input.guardianName.trim()}`,
    `ফোন নম্বর: ${input.phone.trim()}`,
    `শ্রেণি: ${input.className.trim()}`,
    `ঠিকানা: ${input.address.trim()}`,
  ];
  if (input.message.trim()) {
    lines.push(`অতিরিক্ত বার্তা: ${input.message.trim()}`);
  }
  return lines.join('\n');
}

export function buildContactWhatsAppMessage(input: ContactFormInput): string {
  return [
    'আসসালামু আলাইকুম,',
    'অনুপ্রেরণা টিউটোরিয়াল হোমস-এর সাথে যোগাযোগ করতে চাই।',
    '',
    `নাম: ${input.name.trim()}`,
    `ফোন নম্বর: ${input.phone.trim()}`,
    `বার্তা: ${input.message.trim()}`,
  ].join('\n');
}

export function buildWhatsAppUrl(whatsappNumber: string, message: string): string {
  const digits = whatsappNumber.replace(/[^\d]/g, '') || '8801647600638';
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function sortRoutineEntries<T extends { day: string; startTime: string; order?: number }>(
  items: T[]
): T[] {
  return [...items].sort((a, b) => {
    const dayDiff = (DAY_ORDER[a.day] ?? 99) - (DAY_ORDER[b.day] ?? 99);
    if (dayDiff !== 0) return dayDiff;
    const orderDiff = (a.order ?? 0) - (b.order ?? 0);
    if (orderDiff !== 0) return orderDiff;
    return a.startTime.localeCompare(b.startTime);
  });
}

export function formatTimestamp(value: unknown): string {
  if (!value) return '—';
  if (typeof value === 'string') {
    const date = new Date(value);
    if (!Number.isNaN(date.getTime())) {
      return date.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
    }
    return value;
  }
  if (typeof value === 'object' && value !== null && 'seconds' in value) {
    const seconds = (value as { seconds?: number }).seconds;
    if (typeof seconds === 'number') {
      return new Date(seconds * 1000).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      });
    }
  }
  return '—';
}

export function truncateText(text: string, maxLength: number): string {
  const clean = (text || '').trim();
  if (clean.length <= maxLength) return clean;
  return `${clean.slice(0, maxLength).trimEnd()}…`;
}

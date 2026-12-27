import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildAdmissionWhatsAppMessage,
  buildContactWhatsAppMessage,
  buildWhatsAppUrl,
  getMediaId,
  isMediaRef,
  isValidPhone,
  sanitizeUrl,
  sortRoutineEntries,
  validateAdmissionForm,
  validateContactForm,
} from './validation';

test('validateAdmissionForm rejects empty required fields', () => {
  const errors = validateAdmissionForm({
    studentName: '',
    guardianName: '',
    phone: '',
    className: '',
    address: '',
    message: '',
  });
  assert.ok(errors.studentName);
  assert.ok(errors.guardianName);
  assert.ok(errors.phone);
  assert.ok(errors.className);
  assert.ok(errors.address);
});

test('validateAdmissionForm accepts valid inquiry and rejects invalid phone', () => {
  const bad = validateAdmissionForm({
    studentName: 'Rahim',
    guardianName: 'Karim',
    phone: 'abc',
    className: 'Class 8',
    address: 'Comilla',
    message: '',
  });
  assert.ok(bad.phone);

  const ok = validateAdmissionForm({
    studentName: 'Rahim',
    guardianName: 'Karim',
    phone: '01647-600638',
    className: 'Class 8',
    address: 'Comilla',
    message: 'Morning batch please',
  });
  assert.equal(Object.keys(ok).length, 0);
});

test('validateContactForm enforces name, phone, and message', () => {
  const errors = validateContactForm({ name: '', phone: '123', message: 'a' });
  assert.ok(errors.name);
  assert.ok(errors.phone);
  assert.ok(errors.message);

  const valid = validateContactForm({
    name: 'Guardian',
    phone: '01647600638',
    message: 'Class 9 admission query',
  });
  assert.equal(Object.keys(valid).length, 0);
});

test('sanitizeUrl blocks javascript and data URLs while keeping safe URLs', () => {
  assert.equal(sanitizeUrl('javascript:alert(1)'), '');
  assert.equal(sanitizeUrl('data:text/html,<script>alert(1)</script>'), '');
  assert.equal(sanitizeUrl('https://example.com/file.pdf'), 'https://example.com/file.pdf');
  assert.equal(
    sanitizeUrl('/src/assets/images/hero_education_illustration_1798337839023.jpg'),
    '/src/assets/images/hero_education_illustration_1798337839023.jpg'
  );
});

test('buildWhatsAppUrl encodes Bengali message safely', () => {
  const msg = buildAdmissionWhatsAppMessage({
    studentName: 'তানভীর',
    guardianName: 'রফিকুল ইসলাম',
    phone: '01647-600638',
    className: 'Class 9',
    address: 'নগরপাড়, কুমিল্লা',
    message: 'ভর্তি তথ্য চাই',
  });
  const url = buildWhatsAppUrl('8801647-600638', msg);
  assert.ok(url.startsWith('https://wa.me/8801647600638?text='));
  assert.ok(decodeURIComponent(url).includes('তানভীর'));
  assert.ok(decodeURIComponent(url).includes('Class 9'));

  const cMsg = buildContactWhatsAppMessage({
    name: 'সাদিয়া',
    phone: '01647600638',
    message: 'রুটিন জানতে চাই',
  });
  assert.ok(cMsg.includes('সাদিয়া'));
});

test('sortRoutineEntries orders weekdays Saturday-Friday then time', () => {
  const sorted = sortRoutineEntries([
    { day: 'Monday', startTime: '09:00', order: 0 },
    { day: 'Saturday', startTime: '10:00', order: 0 },
    { day: 'Saturday', startTime: '08:30', order: 0 },
  ]);
  assert.deepEqual(
    sorted.map((s) => `${s.day}-${s.startTime}`),
    ['Saturday-08:30', 'Saturday-10:00', 'Monday-09:00']
  );
});

test('isValidPhone handles formatted Bangladesh phone numbers', () => {
  assert.equal(isValidPhone('01647-600638'), true);
  assert.equal(isValidPhone('+880 1647 600638'), true);
  assert.equal(isValidPhone('12'), false);
});

test('isMediaRef and getMediaId validate safe media references', () => {
  assert.equal(isMediaRef('media://abc_123-XYZ'), true);
  assert.equal(getMediaId('media://abc_123-XYZ'), 'abc_123-XYZ');
  assert.equal(isMediaRef('media://../evil'), false);
  assert.equal(isMediaRef('javascript:alert(1)'), false);
  assert.equal(getMediaId('https://example.com/a.png'), null);
});

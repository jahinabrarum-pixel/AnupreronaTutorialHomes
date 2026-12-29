import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, ExternalLink, MessageCircle, Send } from 'lucide-react';
import { useSite } from '../firebase/useSite';
import { submitAdmissionInquiry } from '../firebase/firestoreService';
import { CLASS_LEVEL_OPTIONS } from '../utils/defaults';
import {
  buildAdmissionWhatsAppMessage,
  buildWhatsAppUrl,
  validateAdmissionForm,
  type AdmissionFormInput,
  type ValidationErrors,
} from '../utils/validation';
import { useToast } from '../components/Toast';

export function AdmissionPage() {
  const { settings } = useSite();
  const { showToast } = useToast();
  const [params] = useSearchParams();
  const initialClass = params.get('class') || '';

  const [form, setForm] = useState<AdmissionFormInput>({
    studentName: '',
    guardianName: '',
    phone: '',
    className: CLASS_LEVEL_OPTIONS.includes(initialClass as (typeof CLASS_LEVEL_OPTIONS)[number])
      ? initialClass
      : '',
    address: '',
    message: '',
  });
  const [errors, setErrors] = useState<ValidationErrors<AdmissionFormInput>>({});
  const [submitting, setSubmitting] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [preparedWa, setPreparedWa] = useState<{ url: string; text: string } | null>(null);

  const handlePrepareWhatsApp = () => {
    const nextErrors = validateAdmissionForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const text = buildAdmissionWhatsAppMessage(form);
    const url = buildWhatsAppUrl(settings.whatsapp, text);
    setPreparedWa({ url, text });
    showToast('success', 'হোয়াটসঅ্যাপ বার্তা প্রস্তুত হয়েছে। নিচের বাটনে ক্লিক করে পাঠিয়ে দিন।');
  };

  const handleSubmitWebsite = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateAdmissionForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await submitAdmissionInquiry(form);
      const text = buildAdmissionWhatsAppMessage(form);
      setPreparedWa({ url: buildWhatsAppUrl(settings.whatsapp, text), text });
      setSavedSuccess(true);
      showToast('success', 'আপনার ভর্তি অনুসন্ধানটি সফলভাবে জমা হয়েছে।');
      setForm({
        studentName: '',
        guardianName: '',
        phone: '',
        className: '',
        address: '',
        message: '',
      });
    } catch {
      showToast('error', 'ফর্ম জমা দিতে সমস্যা হয়েছে। অনুগ্রহ করে হোয়াটসঅ্যাপের মাধ্যমে যোগাযোগ করুন।');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div data-page="admission" className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-10">
        <p className="font-en text-xs font-semibold text-[#102A56]/60 tracking-wider">Admission</p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-bold text-[#0B1D3A]">
          ভর্তি অনুসন্ধান ফর্ম
        </h1>
        <p className="mt-2.5 text-base text-[#102A56]/75 max-w-2xl">
          Class 6 থেকে Class 10 পর্যন্ত ভর্তি সংক্রান্ত তথ্যের জন্য নিচের ফর্মটি পূরণ করুন। আপনি সরাসরি ওয়েবসাইটে জমা দিতে পারেন অথবা প্রস্তুতকৃত বার্তাটি হোয়াটসঅ্যাপে পাঠাতে পারেন।
        </p>
      </div>

      <form
        onSubmit={handleSubmitWebsite}
        noValidate
        className="rounded-xl bg-white border border-[#102A56]/10 p-6 sm:p-8 space-y-5 shadow-xs"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="adm-student" className="block text-sm font-semibold text-[#0B1D3A] mb-1.5">
              শিক্ষার্থীর নাম (Student Name) *
            </label>
            <input
              id="adm-student"
              type="text"
              value={form.studentName}
              onChange={(e) => setForm({ ...form, studentName: e.target.value })}
              className="w-full rounded-xl border border-[#102A56]/15 px-4 py-2.5 text-sm text-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#42B9F5]"
              placeholder="শিক্ষার্থীর পূর্ণ নাম"
            />
            {errors.studentName && (
              <p className="mt-1 text-xs text-red-700 font-medium">{errors.studentName}</p>
            )}
          </div>

          <div>
            <label htmlFor="adm-guardian" className="block text-sm font-semibold text-[#0B1D3A] mb-1.5">
              অভিভাবকের নাম (Guardian Name) *
            </label>
            <input
              id="adm-guardian"
              type="text"
              value={form.guardianName}
              onChange={(e) => setForm({ ...form, guardianName: e.target.value })}
              className="w-full rounded-xl border border-[#102A56]/15 px-4 py-2.5 text-sm text-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#42B9F5]"
              placeholder="অভিভাবকের পূর্ণ নাম"
            />
            {errors.guardianName && (
              <p className="mt-1 text-xs text-red-700 font-medium">{errors.guardianName}</p>
            )}
          </div>

          <div>
            <label htmlFor="adm-phone" className="block text-sm font-semibold text-[#0B1D3A] mb-1.5">
              ফোন নম্বর (Phone Number) *
            </label>
            <input
              id="adm-phone"
              type="tel"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="font-en w-full rounded-xl border border-[#102A56]/15 px-4 py-2.5 text-sm text-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#42B9F5]"
              placeholder="01XXXXXXXXX"
            />
            {errors.phone && (
              <p className="mt-1 text-xs text-red-700 font-medium">{errors.phone}</p>
            )}
          </div>

          <div>
            <label htmlFor="adm-class" className="block text-sm font-semibold text-[#0B1D3A] mb-1.5">
              শ্রেণি নির্বাচন করুন (Class) *
            </label>
            <select
              id="adm-class"
              value={form.className}
              onChange={(e) => setForm({ ...form, className: e.target.value })}
              className="w-full rounded-xl border border-[#102A56]/15 bg-white px-4 py-2.5 text-sm text-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#42B9F5]"
            >
              <option value="">শ্রেণি নির্বাচন করুন</option>
              {CLASS_LEVEL_OPTIONS.map((cls) => (
                <option key={cls} value={cls}>
                  {cls}
                </option>
              ))}
            </select>
            {errors.className && (
              <p className="mt-1 text-xs text-red-700 font-medium">{errors.className}</p>
            )}
          </div>
        </div>

        <div>
          <label htmlFor="adm-address" className="block text-sm font-semibold text-[#0B1D3A] mb-1.5">
            ঠিকানা (Address) *
          </label>
          <input
            id="adm-address"
            type="text"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            className="w-full rounded-xl border border-[#102A56]/15 px-4 py-2.5 text-sm text-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#42B9F5]"
            placeholder="বাসা/এলাকা, কুমিল্লা"
          />
          {errors.address && (
            <p className="mt-1 text-xs text-red-700 font-medium">{errors.address}</p>
          )}
        </div>

        <div>
          <label htmlFor="adm-message" className="block text-sm font-semibold text-[#0B1D3A] mb-1.5">
            অতিরিক্ত বার্তা (Additional Message)
          </label>
          <textarea
            id="adm-message"
            rows={4}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full rounded-xl border border-[#102A56]/15 px-4 py-2.5 text-sm text-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#42B9F5]"
            placeholder="আপনার কোনো প্রশ্ন বা পছন্দের সময় থাকলে লিখুন (ঐচ্ছিক)"
          />
          {errors.message && (
            <p className="mt-1 text-xs text-red-700 font-medium">{errors.message}</p>
          )}
        </div>

        <div className="pt-2 flex flex-wrap gap-3">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-xl bg-[#102A56] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0B1D3A] disabled:opacity-60 transition-colors cursor-pointer"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            {submitting ? 'জমা হচ্ছে...' : 'ওয়েবসাইটে জমা দিন'}
          </button>

          <button
            type="button"
            onClick={handlePrepareWhatsApp}
            className="inline-flex items-center gap-2 rounded-xl bg-[#EAF6FF] border border-[#42B9F5]/40 px-6 py-3 text-sm font-semibold text-[#0B1D3A] hover:bg-[#dceeff] transition-colors cursor-pointer"
          >
            <MessageCircle className="h-4 w-4 text-[#102A56]" aria-hidden="true" />
            হোয়াটসঅ্যাপ বার্তা প্রস্তুত করুন
          </button>
        </div>
      </form>

      {savedSuccess && (
        <div
          role="status"
          className="mt-6 rounded-xl bg-emerald-50 border border-emerald-200 p-5 flex items-start gap-3 text-sm text-emerald-900"
        >
          <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700 mt-0.5" aria-hidden="true" />
          <p>
            আপনার ভর্তি অনুসন্ধানটি সফলভাবে সংরক্ষিত হয়েছে। আমাদের প্রতিনিধি শীঘ্রই আপনার সাথে যোগাযোগ করবেন।
          </p>
        </div>
      )}

      {preparedWa && (
        <div className="mt-6 rounded-xl bg-white border border-[#42B9F5]/60 p-6 space-y-4">
          <div>
            <h2 className="text-base font-bold text-[#0B1D3A]">
              প্রস্তুতকৃত হোয়াটসঅ্যাপ বার্তা
            </h2>
            <p className="mt-1 text-xs text-[#102A56]/70">
              গুরুত্বপূর্ণ: বার্তাটি স্বয়ংক্রিয়ভাবে পাঠানো হয়নি। নিচের বাটনে ক্লিক করে WhatsApp খুলে আপনাকে নিজ হাতে “Send” বাটনে ক্লিক করে বার্তাটি পাঠাতে হবে।
            </p>
          </div>
          <pre className="rounded-xl bg-[#F7FAFE] border border-[#102A56]/10 p-4 text-sm text-[#0B1D3A] whitespace-pre-wrap font-sans leading-relaxed">
            {preparedWa.text}
          </pre>
          <a
            href={preparedWa.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-[#102A56] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B1D3A]"
          >
            WhatsApp খুলুন ও বার্তা পাঠান
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      )}
    </div>
  );
}

import { useState, type FormEvent } from 'react';
import { CheckCircle2, ExternalLink, MapPin, MessageCircle, Phone, Send } from 'lucide-react';
import { useSite } from '../firebase/useSite';
import { submitContactMessage } from '../firebase/firestoreService';
import {
  buildContactWhatsAppMessage,
  buildWhatsAppUrl,
  sanitizeUrl,
  validateContactForm,
  type ContactFormInput,
  type ValidationErrors,
} from '../utils/validation';
import { useToast } from '../components/Toast';

export function ContactPage() {
  const { settings } = useSite();
  const { showToast } = useToast();

  const [form, setForm] = useState<ContactFormInput>({ name: '', phone: '', message: '' });
  const [errors, setErrors] = useState<ValidationErrors<ContactFormInput>>({});
  const [submitting, setSubmitting] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [preparedWa, setPreparedWa] = useState<{ url: string; text: string } | null>(null);

  const directWa = buildWhatsAppUrl(
    settings.whatsapp,
    'আসসালামু আলাইকুম, অনুপ্রেরণা টিউটোরিয়াল হোমস-এর সাথে যোগাযোগ করতে চাই।'
  );
  const fbUrl = sanitizeUrl(settings.facebookUrl);
  const mapsUrl = sanitizeUrl(settings.mapsUrl);

  const handlePrepareWhatsApp = () => {
    const nextErrors = validateContactForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const text = buildContactWhatsAppMessage(form);
    setPreparedWa({ url: buildWhatsAppUrl(settings.whatsapp, text), text });
    showToast('success', 'হোয়াটসঅ্যাপ বার্তা প্রস্তুত হয়েছে।');
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validateContactForm(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);
    try {
      await submitContactMessage(form);
      const text = buildContactWhatsAppMessage(form);
      setPreparedWa({ url: buildWhatsAppUrl(settings.whatsapp, text), text });
      setSavedSuccess(true);
      showToast('success', 'আপনার বার্তাটি সফলভাবে সংরক্ষিত হয়েছে।');
      setForm({ name: '', phone: '', message: '' });
    } catch {
      showToast('error', 'বার্তা জমা দিতে সমস্যা হয়েছে। হোয়াটসঅ্যাপের মাধ্যমে চেষ্টা করুন।');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div data-page="contact" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <div className="mb-10">
        <p className="font-en text-xs font-semibold text-[#102A56]/60 tracking-wider">Contact Us</p>
        <h1 className="mt-1 text-3xl sm:text-4xl font-bold text-[#0B1D3A]">যোগাযোগ</h1>
        <p className="mt-2.5 text-base text-[#102A56]/75 max-w-2xl">
          ফোন, হোয়াটসঅ্যাপ, ফেসবুক অথবা নিচের বার্তা ফর্মের মাধ্যমে আমাদের সাথে যোগাযোগ করুন।
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Contact Details */}
        <div className="lg:col-span-5 space-y-5">
          <div className="rounded-xl bg-white border border-[#102A56]/10 p-6 space-y-5">
            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-[#EAF6FF] p-2.5 text-[#102A56] shrink-0">
                <Phone className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-[#0B1D3A]">ফোন (Phone)</h2>
                <a
                  href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`}
                  className="font-en text-base font-semibold text-[#102A56] hover:text-[#42B9F5] tabular-nums"
                >
                  {settings.phone}
                </a>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="rounded-lg bg-[#EAF6FF] p-2.5 text-[#102A56] shrink-0">
                <MapPin className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-[#0B1D3A]">ঠিকানা (Address)</h2>
                <p className="text-sm text-[#102A56]/80 leading-relaxed mt-0.5">
                  {settings.address}
                </p>
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <a
                href={directWa}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#102A56] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#0B1D3A]"
              >
                <MessageCircle className="h-4 w-4 text-[#42B9F5]" aria-hidden="true" />
                WhatsApp
              </a>
              {fbUrl && (
                <a
                  href={fbUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#102A56]/15 px-4 py-2.5 text-xs font-semibold text-[#0B1D3A] hover:bg-[#EAF6FF]"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  Facebook
                </a>
              )}
              {mapsUrl && (
                <a
                  href={mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#102A56]/15 px-4 py-2.5 text-xs font-semibold text-[#0B1D3A] hover:bg-[#EAF6FF]"
                >
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Google Maps
                </a>
              )}
            </div>
          </div>

          <div className="rounded-xl overflow-hidden border border-[#102A56]/10 bg-white">
            <iframe
              title="Anuprerona Tutorial Homes Location"
              src="https://maps.google.com/maps?q=JXR9%2BFFJ%2C%203542%20Comilla%2C%20Bangladesh&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="w-full h-64 border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

        {/* Contact Message Form */}
        <div className="lg:col-span-7 space-y-5">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-xl bg-white border border-[#102A56]/10 p-6 sm:p-8 space-y-5"
          >
            <h2 className="text-xl font-bold text-[#0B1D3A]">বার্তা পাঠান (Send Message)</h2>

            <div>
              <label htmlFor="contact-name" className="block text-sm font-semibold text-[#0B1D3A] mb-1.5">
                নাম (Name) *
              </label>
              <input
                id="contact-name"
                type="text"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full rounded-xl border border-[#102A56]/15 px-4 py-2.5 text-sm text-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#42B9F5]"
                placeholder="আপনার নাম"
              />
              {errors.name && <p className="mt-1 text-xs text-red-700 font-medium">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#0B1D3A] mb-1.5">
                ফোন নম্বর (Phone) *
              </label>
              <input
                id="contact-phone"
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
              <label htmlFor="contact-msg" className="block text-sm font-semibold text-[#0B1D3A] mb-1.5">
                বার্তা (Message) *
              </label>
              <textarea
                id="contact-msg"
                rows={4}
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full rounded-xl border border-[#102A56]/15 px-4 py-2.5 text-sm text-[#0B1D3A] focus:outline-none focus:ring-2 focus:ring-[#42B9F5]"
                placeholder="আপনার প্রশ্ন বা বার্তা লিখুন"
              />
              {errors.message && (
                <p className="mt-1 text-xs text-red-700 font-medium">{errors.message}</p>
              )}
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center gap-2 rounded-xl bg-[#102A56] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0B1D3A] disabled:opacity-60 cursor-pointer"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {submitting ? 'জমা হচ্ছে...' : 'বার্তা জমা দিন'}
              </button>

              <button
                type="button"
                onClick={handlePrepareWhatsApp}
                className="inline-flex items-center gap-2 rounded-xl bg-[#EAF6FF] border border-[#42B9F5]/40 px-6 py-3 text-sm font-semibold text-[#0B1D3A] hover:bg-[#dceeff] cursor-pointer"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                হোয়াটসঅ্যাপে প্রস্তুত করুন
              </button>
            </div>
          </form>

          {savedSuccess && (
            <div
              role="status"
              className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-2.5 text-sm text-emerald-900"
            >
              <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0" aria-hidden="true" />
              <span>আপনার বার্তাটি সফলভাবে সংরক্ষিত হয়েছে।</span>
            </div>
          )}

          {preparedWa && (
            <div className="rounded-xl bg-white border border-[#42B9F5]/60 p-6 space-y-3">
              <h3 className="text-sm font-bold text-[#0B1D3A]">প্রস্তুতকৃত হোয়াটসঅ্যাপ বার্তা</h3>
              <p className="text-xs text-[#102A56]/70">
                বার্তাটি স্বয়ংক্রিয়ভাবে পাঠানো হয়নি। নিচের বাটনে ক্লিক করে WhatsApp-এ গিয়ে Send করুন।
              </p>
              <pre className="rounded-xl bg-[#F7FAFE] border border-[#102A56]/10 p-4 text-sm text-[#0B1D3A] whitespace-pre-wrap font-sans">
                {preparedWa.text}
              </pre>
              <a
                href={preparedWa.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#102A56] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#0B1D3A]"
              >
                WhatsApp খুলুন
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

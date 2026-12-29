import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ExternalLink, MapPin, MessageCircle, Phone, Pin } from 'lucide-react';
import { useSite } from '../firebase/useSite';
import {
  listClasses,
  listExams,
  listGallery,
  listNotices,
  listRoutines,
  listMaterials,
  listTeachers,
  listTestimonials,
} from '../firebase/firestoreService';
import type {
  AcademicClass,
  ExamAnnouncement,
  GalleryItem,
  Notice,
  RoutineEntry,
  StudyMaterial,
  Teacher,
  Testimonial,
} from '../types/models';
import {
  ASSETS,
  DEFAULT_CLASS_TEMPLATES,
  NOTICE_CATEGORY_BN,
  NOTICE_EMPTY_TEXT,
} from '../utils/defaults';
import { buildWhatsAppUrl, isMediaRef, sanitizeUrl } from '../utils/validation';
import { ClassDetailModal } from '../components/ClassDetailModal';
import { TeacherDetailModal } from '../components/TeacherDetailModal';
import { TeacherSlider } from '../components/TeacherSlider';
import { GallerySlider } from '../components/GallerySlider';
import { SafeImage } from '../components/SafeImage';
import { EmptyState } from '../components/EmptyState';

export function HomePage() {
  const { settings, homepage, about } = useSite();
  const [classes, setClasses] = useState<AcademicClass[]>([]);
  const [teachers, setTeachers] = useState<Teacher[]>([]);
  const [notices, setNotices] = useState<Notice[]>([]);
  const [exams, setExams] = useState<ExamAnnouncement[]>([]);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [routines, setRoutines] = useState<RoutineEntry[]>([]);
  const [materials, setMaterials] = useState<StudyMaterial[]>([]);
  const [selectedClass, setSelectedClass] = useState<AcademicClass | null>(null);
  const [selectedTeacher, setSelectedTeacher] = useState<Teacher | null>(null);
  const [heroIndex, setHeroIndex] = useState(0);

  useEffect(() => {
    let active = true;
    Promise.all([
      listClasses(true),
      listTeachers(true),
      listNotices(true),
      listExams(true),
      listGallery(true),
      listTestimonials(true),
      listRoutines(true),
      listMaterials(true),
    ]).then(([c, t, n, e, g, ts, r, m]) => {
      if (!active) return;
      setClasses(c);
      setTeachers(t);
      setNotices(n);
      setExams(e);
      setGallery(g);
      setTestimonials(ts);
      setRoutines(r);
      setMaterials(m);
    });
    return () => {
      active = false;
    };
  }, []);

  // Show Firestore classes when published; fall back to structural Class 6–10 templates (no fake stats/people) so the academic catalog is always navigable
  const displayClasses: AcademicClass[] =
    classes.length > 0
      ? classes
      : DEFAULT_CLASS_TEMPLATES.map((tpl, idx) => ({ ...tpl, id: `class-${idx + 6}` }));

  const s = homepage.sections;
  const waUrl = buildWhatsAppUrl(
    settings.whatsapp,
    'আসসালামু আলাইকুম, অনুপ্রেরণা টিউটোরিয়াল হোমস সম্পর্কে জানতে চাই।'
  );
  const fbUrl = sanitizeUrl(settings.facebookUrl);
  const heroImages = [homepage.heroImageUrl, ...gallery.slice(0, 4).map((item) => item.imageUrl)]
    .filter((url): url is string => Boolean(url));

  useEffect(() => {
    if (heroImages.length < 2) return;
    const timer = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % heroImages.length);
    }, 5200);
    return () => window.clearInterval(timer);
  }, [heroImages.length]);

  return (
    <div>
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden bg-[#EAF6FF] border-b border-[#102A56]/8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="font-en text-sm font-semibold text-[#102A56] tracking-wide">
                {homepage.heroTagline}
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-[2.9rem] font-bold text-[#0B1D3A] leading-[1.22] tracking-tight">
                {homepage.heroHeadline}
              </h1>
              <p className="text-base sm:text-lg text-[#102A56]/75 leading-relaxed max-w-xl">
                {homepage.heroDescription}
              </p>
              <div className="pt-3 flex flex-wrap items-center gap-3.5">
                <Link
                  to="/classes"
                  className="font-en inline-flex items-center gap-2 rounded-xl bg-[#102A56] px-6 py-3 text-sm font-semibold text-white hover:bg-[#0B1D3A] transition-colors shadow-sm"
                >
                  {homepage.primaryButtonText || 'Explore Classes'}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/admission"
                  className="font-en inline-flex items-center gap-2 rounded-xl border border-[#102A56]/20 bg-white px-6 py-3 text-sm font-semibold text-[#0B1D3A] hover:border-[#42B9F5] hover:bg-[#EAF6FF]/60 transition-colors"
                >
                  {homepage.secondaryButtonText || 'Admission Inquiry'}
                </Link>
              </div>
              <p className="text-xs text-[#102A56]/60 pt-2">
                {settings.institutionName} · {settings.address}
              </p>
            </div>

            <div className="lg:col-span-6 flex justify-center">
              <div className="relative w-full max-w-lg rounded-2xl overflow-hidden shadow-md border border-[#102A56]/10 bg-[#EAF6FF]">
                <SafeImage
                  src={heroImages[heroIndex] || ASSETS.heroIllustration}
                  alt={settings.englishName}
                  loading="eager"
                  className="w-full h-auto object-cover aspect-4/3"
                />
                {heroImages.length > 1 && (
                  <div className="absolute bottom-3 left-0 right-0 flex items-center justify-center gap-2" aria-label="হোমপেজ ছবির স্লাইডার">
                    {heroImages.map((image, index) => (
                      <button
                        key={image + index}
                        type="button"
                        onClick={() => setHeroIndex(index)}
                        aria-label={`ছবি ${index + 1} দেখুন`}
                        aria-current={heroIndex === index ? 'true' : undefined}
                        className={`h-2 rounded-full border border-white/70 transition-all ${heroIndex === index ? 'w-7 bg-white' : 'w-2 bg-white/55 hover:bg-white'}`}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Quick Information */}
      {s.quickInfo && homepage.quickInfo?.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 -mt-7 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {homepage.quickInfo.map((item, idx) => (
              <Link
                key={`${item.title}-${idx}`}
                to={item.href || '/classes'}
                className="group rounded-2xl bg-white p-5 border border-[#102A56]/10 shadow-sm hover:border-[#42B9F5]/70 hover:shadow-md transition-all"
              >
                <h2 className="text-base font-bold text-[#0B1D3A] group-hover:text-[#102A56] flex items-center justify-between gap-2">
                  <span>{item.title}</span>
                  <ArrowRight className="h-4 w-4 text-[#42B9F5] shrink-0 transition-transform group-hover:translate-x-0.5" />
                </h2>
                <p className="mt-2 text-sm text-[#102A56]/70 leading-relaxed">{item.description}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 3. About Section */}
      {s.about && (
        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
            <div className="lg:col-span-6">
              <div className="h-full min-h-[280px] rounded-2xl overflow-hidden border border-[#102A56]/10 bg-[#EAF6FF]">
                <SafeImage
                  src={about.imageUrl || ASSETS.aboutPhoto}
                  alt={settings.institutionName}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
              <p className="font-en text-xs font-semibold text-[#102A56]/60 tracking-wider">
                About Us
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1D3A] leading-tight">
                {settings.institutionName}
              </h2>
              <p className="text-base text-[#102A56]/80 leading-relaxed">{about.introduction}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-[#102A56]/10">
                <div>
                  <h3 className="text-sm font-bold text-[#0B1D3A]">আমাদের লক্ষ্য</h3>
                  <p className="mt-1.5 text-sm text-[#102A56]/70 leading-relaxed">{about.mission}</p>
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#0B1D3A]">আমাদের উদ্দেশ্য</h3>
                  <p className="mt-1.5 text-sm text-[#102A56]/70 leading-relaxed">{about.vision}</p>
                </div>
              </div>
              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#102A56] hover:text-[#42B9F5] transition-colors"
                >
                  বিস্তারিত জানুন
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4. Our Classes */}
      {s.classes && (
        <section className="bg-white border-y border-[#102A56]/8 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div>
                <p className="font-en text-xs font-semibold text-[#102A56]/60 tracking-wider">
                  Our Classes
                </p>
                <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#0B1D3A]">
                  আমাদের শ্রেণিসমূহ (Class 6 – 10)
                </h2>
              </div>
              <Link
                to="/classes"
                className="font-en text-sm font-semibold text-[#102A56] hover:text-[#42B9F5] inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                View all classes
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {displayClasses.map((cls) => (
                <button
                  key={cls.id}
                  type="button"
                  onClick={() => setSelectedClass(cls)}
                  className="group text-left rounded-2xl border border-[#102A56]/10 bg-[#F7FAFE] overflow-hidden hover:border-[#42B9F5] hover:shadow-md transition-all flex flex-col cursor-pointer"
                >
                  <div className="aspect-4/3 overflow-hidden bg-[#EAF6FF]">
                    <SafeImage
                      src={cls.imageUrl}
                      alt={cls.name}
                      fallbackLabel={cls.banglaName}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <p className="font-en text-xs font-medium text-[#102A56]/60">{cls.name}</p>
                    <h3 className="mt-1 text-lg font-bold text-[#0B1D3A]">{cls.banglaName}</h3>
                    <p className="mt-2 text-sm text-[#102A56]/75 leading-relaxed flex-1">
                      {cls.description}
                    </p>
                    <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#102A56] group-hover:text-[#0B1D3A]">
                      বিস্তারিত দেখুন
                      <ArrowRight className="h-4 w-4 text-[#42B9F5]" aria-hidden="true" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. Why Choose Us */}
      {s.whyChooseUs && homepage.whyChooseUs?.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="max-w-2xl mb-10">
            <p className="font-en text-xs font-semibold text-[#102A56]/60 tracking-wider">
              Why Choose Us
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#0B1D3A]">
              কেন অনুপ্রেরণা টিউটোরিয়াল হোমস?
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {homepage.whyChooseUs.map((item, idx) => (
              <div
                key={`${item.title}-${idx}`}
                className="rounded-2xl bg-white p-6 border border-[#102A56]/10"
              >
                <span className="font-en text-xs font-semibold text-[#42B9F5] tabular-nums">
                  {String(idx + 1).padStart(2, '0')}.
                </span>
                <h3 className="mt-2 text-base font-bold text-[#0B1D3A]">{item.title}</h3>
                <p className="mt-2 text-sm text-[#102A56]/70 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 6. Our Teachers Slider */}
      {s.teachers && (
        <section className="bg-white border-y border-[#102A56]/8 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
              <div>
                <p className="font-en text-xs font-semibold text-[#102A56]/60 tracking-wider">
                  Our Teachers
                </p>
                <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#0B1D3A]">
                  আমাদের শিক্ষকমণ্ডলী
                </h2>
              </div>
              <Link
                to="/teachers"
                className="font-en text-sm font-semibold text-[#102A56] hover:text-[#42B9F5] inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                All teachers
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <TeacherSlider
              teachers={teachers}
              classes={displayClasses}
              onSelect={setSelectedTeacher}
            />
          </div>
        </section>
      )}

      {/* 7. Latest Notices & 8. Exam Updates */}
      {(s.notices || s.exams) && (
        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {s.notices && (
              <div className={s.exams ? 'lg:col-span-7' : 'lg:col-span-12'}>
                <div className="flex items-end justify-between gap-4 mb-5">
                  <div>
                    <p className="font-en text-xs font-semibold text-[#102A56]/60 tracking-wider">
                      Latest Notices
                    </p>
                    <h2 className="mt-1 text-2xl font-bold text-[#0B1D3A]">সাম্প্রতিক নোটিশ</h2>
                  </div>
                  <Link
                    to="/notices"
                    className="font-en text-sm font-semibold text-[#102A56] hover:text-[#42B9F5] whitespace-nowrap"
                  >
                    See all
                  </Link>
                </div>

                {notices.length === 0 ? (
                  <EmptyState title={NOTICE_EMPTY_TEXT} />
                ) : (
                  <div className="rounded-2xl bg-white border border-[#102A56]/10 divide-y divide-[#102A56]/8 overflow-hidden">
                    {notices.slice(0, 5).map((notice) => (
                      <article key={notice.id} className="p-5 hover:bg-[#F7FAFE] transition-colors">
                        <div className="flex items-center gap-2 text-xs text-[#102A56]/60">
                          {notice.pinned && (
                            <>
                              <span className="inline-flex items-center gap-1 font-semibold text-[#102A56]">
                                <Pin className="h-3 w-3 text-[#42B9F5]" aria-hidden="true" />
                                গুরুত্বপূর্ণ
                              </span>
                              <span aria-hidden="true">·</span>
                            </>
                          )}
                          <span>{NOTICE_CATEGORY_BN[notice.category] || notice.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{notice.publicationDate}</span>
                        </div>
                        <h3 className="mt-1.5 text-base font-bold text-[#0B1D3A]">
                          {notice.title}
                        </h3>
                        <p className="mt-1 text-sm text-[#102A56]/75 line-clamp-2 leading-relaxed">
                          {notice.description}
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}

            {s.exams && (
              <div className={s.notices ? 'lg:col-span-5' : 'lg:col-span-12'}>
                <div className="flex items-end justify-between gap-4 mb-5">
                  <div>
                    <p className="font-en text-xs font-semibold text-[#102A56]/60 tracking-wider">
                      Exam Updates
                    </p>
                    <h2 className="mt-1 text-2xl font-bold text-[#0B1D3A]">পরীক্ষা ও ফলাফল</h2>
                  </div>
                  <Link
                    to="/results"
                    className="font-en text-sm font-semibold text-[#102A56] hover:text-[#42B9F5] whitespace-nowrap"
                  >
                    See all
                  </Link>
                </div>

                {exams.length === 0 ? (
                  <EmptyState
                    title="কোনো পরীক্ষা বিজ্ঞপ্তি নেই"
                    description="পরবর্তী পরীক্ষার তারিখ ও অনুমোদিত ফলাফল এখানে প্রকাশিত হবে।"
                  />
                ) : (
                  <div className="rounded-2xl bg-white border border-[#102A56]/10 divide-y divide-[#102A56]/8 overflow-hidden">
                    {exams.slice(0, 4).map((exam) => (
                      <article key={exam.id} className="p-5">
                        <p className="text-xs text-[#102A56]/60 tabular-nums">
                          {exam.className || 'সকল শ্রেণি'}
                          {exam.examDate ? ` · ${exam.examDate}` : ''}
                        </p>
                        <h3 className="mt-1 text-base font-bold text-[#0B1D3A]">{exam.title}</h3>
                        <p className="mt-1 text-sm text-[#102A56]/75 line-clamp-2">
                          {exam.description}
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 9. Student Gallery */}
      {s.gallery && (
        <section className="bg-white border-y border-[#102A56]/8 py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <p className="font-en text-xs font-semibold text-[#102A56]/60 tracking-wider">
                  Gallery
                </p>
                <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#0B1D3A]">
                  প্রতিষ্ঠানের গ্যালারি
                </h2>
              </div>
              <Link
                to="/gallery"
                className="font-en text-sm font-semibold text-[#102A56] hover:text-[#42B9F5] whitespace-nowrap"
              >
                Open gallery
              </Link>
            </div>
            <GallerySlider items={gallery} />
          </div>
        </section>
      )}

      {/* 10. Testimonials */}
      {s.testimonials && (
        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
          <div className="mb-8">
            <p className="font-en text-xs font-semibold text-[#102A56]/60 tracking-wider">
              Testimonials
            </p>
            <h2 className="mt-1 text-2xl sm:text-3xl font-bold text-[#0B1D3A]">
              শিক্ষার্থী ও অভিভাবকদের মতামত
            </h2>
          </div>

          {testimonials.length === 0 ? (
            <EmptyState
              title="এখনো কোনো মতামত প্রকাশিত হয়নি"
              description="শুধুমাত্র অনুমোদিত ও বাস্তব শিক্ষার্থী বা অভিভাবকদের মতামত অ্যাডমিন ড্যাশবোর্ড থেকে এখানে প্রকাশ করা হবে।"
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.slice(0, 6).map((item) => (
                <figure
                  key={item.id}
                  className="rounded-2xl bg-white border border-[#102A56]/10 p-6 flex flex-col justify-between"
                >
                  <blockquote className="text-sm text-[#102A56]/80 leading-relaxed">
                    “{item.quote}”
                  </blockquote>
                  <figcaption className="mt-5 pt-4 border-t border-[#102A56]/8 flex items-center gap-3">
                    {item.photoUrl && (isMediaRef(item.photoUrl) || sanitizeUrl(item.photoUrl)) ? (
                      <div className="h-10 w-10 rounded-full overflow-hidden shrink-0">
                        <SafeImage src={item.photoUrl} alt={item.name} />
                      </div>
                    ) : null}
                    <div>
                      <p className="text-sm font-bold text-[#0B1D3A]">{item.name}</p>
                      {item.role && <p className="text-xs text-[#102A56]/60">{item.role}</p>}
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 11. Facebook Section */}
      {s.facebook && fbUrl && (
        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-16">
          <div className="relative rounded-3xl overflow-hidden bg-[#0B1D3A] text-white border border-[#102A56]/15">
            <img
              src={ASSETS.bannerBg}
              alt=""
              aria-hidden="true"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
            />
            <div className="relative px-6 py-12 sm:px-12 sm:py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="max-w-xl">
                <p className="font-en text-xs font-semibold text-[#42B9F5] tracking-wider">
                  Stay Connected
                </p>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold leading-tight">
                  আমাদের অফিসিয়াল ফেসবুক পেজে যুক্ত থাকুন
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-white/80 leading-relaxed">
                  ক্লাস সংক্রান্ত সর্বশেষ আপডেট, গুরুত্বপূর্ণ ঘোষণা এবং পরীক্ষার তথ্য পেতে আমাদের ফেসবুক পেজটি অনুসরণ করুন।
                </p>
              </div>
              <a
                href={fbUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-en shrink-0 inline-flex items-center gap-2 rounded-xl bg-[#42B9F5] px-6 py-3 text-sm font-semibold text-[#0B1D3A] hover:bg-[#6bc9f8] transition-colors"
              >
                Visit Facebook Page
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      )}

      {/* 12. Contact Preview */}
      {s.contact && (
        <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-8">
          <div className="rounded-3xl bg-white border border-[#102A56]/10 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="font-en text-xs font-semibold text-[#102A56]/60 tracking-wider">
                Contact
              </p>
              <h2 className="text-2xl sm:text-3xl font-bold text-[#0B1D3A]">
                সরাসরি যোগাযোগ করুন
              </h2>
              <div className="space-y-3 text-sm text-[#102A56]/80 pt-1">
                <p className="flex items-center gap-2.5">
                  <Phone className="h-4 w-4 text-[#42B9F5] shrink-0" aria-hidden="true" />
                  <a href={`tel:${settings.phone.replace(/[^\d+]/g, '')}`} className="font-en font-semibold text-[#0B1D3A] tabular-nums">
                    {settings.phone}
                  </a>
                </p>
                <p className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-[#42B9F5] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{settings.address}</span>
                </p>
              </div>
            </div>
            <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#102A56] px-5 py-3 text-sm font-semibold text-white hover:bg-[#0B1D3A] transition-colors"
              >
                <MessageCircle className="h-4 w-4 text-[#42B9F5]" aria-hidden="true" />
                হোয়াটসঅ্যাপে বার্তা
              </a>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[#102A56]/20 px-5 py-3 text-sm font-semibold text-[#0B1D3A] hover:bg-[#EAF6FF] transition-colors"
              >
                যোগাযোগ পেজ
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Modals */}
      <ClassDetailModal
        selectedClass={selectedClass}
        onClose={() => setSelectedClass(null)}
        teachers={teachers}
        routines={routines}
        exams={exams}
        materials={materials}
        notices={notices}
      />
      <TeacherDetailModal
        teacher={selectedTeacher}
        classes={displayClasses}
        onClose={() => setSelectedTeacher(null)}
      />
    </div>
  );
}

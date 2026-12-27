import { AboutContent, AcademicClass, HomepageConfig, SiteSettings } from '../types/models';

export const ADMIN_OWNER_EMAIL = 'abrarjahin702@gmail.com';

export const ASSETS = {
  heroIllustration: '/src/assets/images/hero_education_illustration_1798337839023.jpg',
  aboutPhoto: '/src/assets/images/about_study_environment_1798337837842.jpg',
  classFoundation: '/src/assets/images/class_foundation_art_1798337839132.jpg',
  classSecondary: '/src/assets/images/class_secondary_art_1798337840608.jpg',
  bannerBg: '/src/assets/images/institution_banner_bg_1798337841515.jpg',
};

export const NOTICE_EMPTY_TEXT = 'বর্তমানে কোনো নতুন নোটিশ প্রকাশিত হয়নি।';

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  institutionName: 'অনুপ্রেরণা টিউটোরিয়াল হোমস',
  englishName: 'Anuprerona Tutorial Homes',
  logoUrl: '',
  phone: '01647-600638',
  whatsapp: '8801647600638',
  address: 'JXR9+FFJ, 3542 নগরপাড় রোড, Comilla, Bangladesh',
  facebookUrl:
    'https://www.facebook.com/p/%E0%A6%85%E0%A6%A8%E0%A7%81%E0%A6%AA%E0%A7%8D%E0%A6%B0%E0%A7%87%E0%A6%B0%E0%A3%A3%E0%A6%BE-%E0%A6%9F%E0%A6%BF%E0%A6%89%E0%A6%9F%E0%A7%8B%E0%A6%B0%E0%A6%B2-%E0%A6%B9%E0%A7%8B%E0%A6%AE%E0%A6%B8-100027862886297/',
  email: '',
  footerText:
    'ষষ্ঠ থেকে দশম শ্রেণির শিক্ষার্থীদের জন্য মানসম্মত শিক্ষা ও সঠিক দিকনির্দেশনার নির্ভরযোগ্য শিক্ষাঙ্গন।',
  seoTitle: 'Anuprerona Tutorial Homes | অনুপ্রেরণা টিউটোরিয়াল হোমস',
  seoDescription:
    'Learn Today, Lead Tomorrow. Comilla-এর ষষ্ঠ থেকে দশম শ্রেণির শিক্ষার্থীদের জন্য নির্ভরযোগ্য শিক্ষাঙ্গন।',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=JXR9%2BFFJ%2C+3542+%E0%A6%A8%E0%A6%97%E0%A6%B0%E0%A6%AA%E0%A6%BE%E0%A6%A1%E0%A6%BC+%E0%A6%B0%E0%A7%8B%E0%A6%A1%2C+Comilla%2C+Bangladesh',
};

export const DEFAULT_HOMEPAGE_CONFIG: HomepageConfig = {
  heroHeadline: 'শেখার প্রতিটি ধাপে অনুপ্রেরণা হোক সঙ্গী',
  heroTagline: 'Learn Today, Lead Tomorrow.',
  heroDescription:
    'ষষ্ঠ থেকে দশম শ্রেণির শিক্ষার্থীদের জন্য মানসম্মত শিক্ষা, সঠিক দিকনির্দেশনা এবং আত্মবিশ্বাসের সঙ্গে এগিয়ে যাওয়ার একটি নির্ভরযোগ্য শিক্ষাঙ্গন।',
  heroImageUrl: ASSETS.heroIllustration,
  primaryButtonText: 'Explore Classes',
  secondaryButtonText: 'Admission Inquiry',
  quickInfo: [
    {
      title: 'শ্রেণি কার্যক্রম',
      description: 'Class 6 থেকে Class 10 পর্যন্ত সুশৃঙ্খল ও বিষয়ভিত্তিক পাঠদান।',
      href: '/classes',
    },
    {
      title: 'ক্লাস রুটিন',
      description: 'শ্রেণিভেদে সাপ্তাহিক ক্লাস সময়সূচি দেখুন এবং প্রিন্ট করুন।',
      href: '/routine',
    },
    {
      title: 'নোটিশ বোর্ড',
      description: 'ভর্তি, পরীক্ষা ও ক্লাস সংক্রান্ত সর্বশেষ প্রকাশিত বিজ্ঞপ্তি।',
      href: '/notices',
    },
    {
      title: 'ভর্তি তথ্য',
      description: 'সরাসরি ফর্ম বা হোয়াটসঅ্যাপে ভর্তি সংক্রান্ত অনুসন্ধান পাঠান।',
      href: '/admission',
    },
  ],
  whyChooseUs: [
    {
      title: 'বিষয়ভিত্তিক সুস্পষ্ট পাঠদান',
      description: 'প্রতিটি অধ্যায়ের মূল ধারণা সহজ ও প্রাঞ্জলভাবে উপস্থাপন করা হয়।',
    },
    {
      title: 'নিয়মিত মূল্যায়ন ও পরীক্ষা',
      description: 'প্রস্তুতি যাচাইয়ে সাপ্তাহিক ও অধ্যায়ভিত্তিক পরীক্ষা এবং দিকনির্দেশনা।',
    },
    {
      title: 'শিক্ষার্থীর প্রতি যত্নশীল নজরদারি',
      description: 'দুর্বলতা চিহ্নিত করে আলাদা অনুশীলন ও সমাধানের সুযোগ।',
    },
    {
      title: 'প্রয়োজনীয় স্টাডি ম্যাটেরিয়ালস',
      description: 'নোট, সাজেশন, অনুশীলন প্রশ্ন এবং মডেল টেস্টের ডিজিটাল সংগ্রহ।',
    },
  ],
  sections: {
    quickInfo: true,
    about: true,
    classes: true,
    whyChooseUs: true,
    teachers: true,
    notices: true,
    exams: true,
    gallery: true,
    testimonials: true,
    facebook: true,
    contact: true,
  },
};

export const DEFAULT_ABOUT_CONTENT: AboutContent = {
  introduction:
    'অনুপ্রেরণা টিউটোরিয়াল হোমস (Anuprerona Tutorial Homes) কুমিল্লার নগরপাড় রোডে অবস্থিত একটি শিক্ষাপ্রতিষ্ঠান, যেখানে ষষ্ঠ থেকে দশম শ্রেণির শিক্ষার্থীদের জন্য নিয়মিত পাঠদান ও দিকনির্দেশনা প্রদান করা হয়।',
  mission:
    'শিক্ষার্থীদের মৌলিক ধারণা সুদৃঢ় করা এবং পড়াশোনার প্রতি আগ্রহ ও আত্মবিশ্বাস গড়ে তোলা।',
  vision:
    'প্রতিটি শিক্ষার্থী যেন নিজের সামর্থ্যের সর্বোচ্চ ব্যবহার করে সঠিক জ্ঞান ও নৈতিক মূল্যবোধ নিয়ে এগিয়ে যেতে পারে।',
  teachingApproach:
    'প্রতিটি শ্রেণির পাঠ্যক্রম অনুযায়ী পরিকল্পিত লেকচার, নিয়মিত অনুশীলন, অধ্যায়ভিত্তিক পরীক্ষা এবং প্রশ্নোত্তর পর্বের মাধ্যমে সহজবোধ্য শিক্ষা নিশ্চিত করা হয়।',
  imageUrl: ASSETS.aboutPhoto,
};

export const DEFAULT_CLASS_TEMPLATES: Omit<AcademicClass, 'id'>[] = [
  {
    name: 'Class 6',
    banglaName: 'ষষ্ঠ শ্রেণি',
    level: '6',
    description: 'মাধ্যমিক শিক্ষার মজবুত ভিত্তি গড়ে তোলার জন্য সুশৃঙ্খল ও আনন্দদায়ক পাঠদান।',
    popupIntro: 'ষষ্ঠ শ্রেণির শিক্ষার্থীদের জন্য মূল বিষয়গুলোতে শক্ত ভিত্তি তৈরি করার বিশেষ দিকনির্দেশনা।',
    examInfo: 'অধ্যায়ভিত্তিক ও মাসিক মূল্যায়নের বিস্তারিত তথ্য অ্যাডমিন ড্যাশবোর্ড থেকে হালনাগাদ করা হবে।',
    imageUrl: ASSETS.classFoundation,
    subjects: [],
    teacherIds: [],
    published: true,
    order: 1,
  },
  {
    name: 'Class 7',
    banglaName: 'সপ্তম শ্রেণি',
    level: '7',
    description: 'গণিত, বিজ্ঞান ও ইংরেজিসহ সকল বিষয়ে স্পষ্ট ধারণা ও নিয়মিত অনুশীলন।',
    popupIntro: 'সপ্তম শ্রেণির পাঠ্যক্রম অনুযায়ী ধারাবাহিক ক্লাস ও অনুশীলন কার্যক্রম।',
    examInfo: 'পরীক্ষার সময়সূচি ও বিজ্ঞপ্তি নিয়মিত নোটিশ বোর্ডে প্রকাশিত হবে।',
    imageUrl: ASSETS.classFoundation,
    subjects: [],
    teacherIds: [],
    published: true,
    order: 2,
  },
  {
    name: 'Class 8',
    banglaName: 'অষ্টম শ্রেণি',
    level: '8',
    description: 'পরবর্তী মাধ্যমিক স্তরের প্রস্তুতির জন্য নিবিড় পরিচর্যা ও মডেল অনুশীলন।',
    popupIntro: 'অষ্টম শ্রেণির শিক্ষার্থীদের জন্য সুসংগঠিত অধ্যায়ভিত্তিক প্রস্তুতি।',
    examInfo: 'মডেল টেস্ট ও সাপ্তাহিক পরীক্ষার তথ্য অ্যাডমিন প্যানেল থেকে যুক্ত করা যাবে।',
    imageUrl: ASSETS.classFoundation,
    subjects: [],
    teacherIds: [],
    published: true,
    order: 3,
  },
  {
    name: 'Class 9',
    banglaName: 'নবম শ্রেণি',
    level: '9',
    description: 'এসএসসি প্রস্তুতির গুরুত্বপূর্ণ ধাপে বিষয়ভিত্তিক গভীর অনুশীলন ও দিকনির্দেশনা।',
    popupIntro: 'নবম শ্রেণির শিক্ষার্থীদের জন্য পরিকল্পিত সিলেবাস সমাপ্তি ও নিয়মিত রিভিশন।',
    examInfo: 'পরীক্ষা সংক্রান্ত সকল আপডেট এক্সাম ও রেজাল্ট পাতায় পাওয়া যাবে।',
    imageUrl: ASSETS.classSecondary,
    subjects: [],
    teacherIds: [],
    published: true,
    order: 4,
  },
  {
    name: 'Class 10',
    banglaName: 'দশম শ্রেণি',
    level: '10',
    description: 'এসএসসি পরীক্ষার পূর্ণাঙ্গ প্রস্তুতি, মডেল টেস্ট ও ব্যক্তিগত সমস্যা সমাধান।',
    popupIntro: 'দশম শ্রেণির শিক্ষার্থীদের জন্য বোর্ড পরীক্ষাভিত্তিক চূড়ান্ত প্রস্তুতি ও মূল্যায়ন।',
    examInfo: 'মডেল টেস্ট ও চূড়ান্ত পরীক্ষার রুটিন প্রকাশের পর এখানে যুক্ত করা হবে।',
    imageUrl: ASSETS.classSecondary,
    subjects: [],
    teacherIds: [],
    published: true,
    order: 5,
  },
];

export const CLASS_LEVEL_OPTIONS = ['Class 6', 'Class 7', 'Class 8', 'Class 9', 'Class 10'] as const;

export const NOTICE_CATEGORIES = [
  'Admission Notice',
  'Examination Notice',
  'Class Notice',
  'General Notice',
] as const;

export const NOTICE_CATEGORY_BN: Record<string, string> = {
  'Admission Notice': 'ভর্তি নোটিশ',
  'Examination Notice': 'পরীক্ষার নোটিশ',
  'Class Notice': 'ক্লাস নোটিশ',
  'General Notice': 'সাধারণ নোটিশ',
};

export const MATERIAL_CATEGORIES = [
  'PDF Notes',
  'Chapter-wise Suggestions',
  'Practice Questions',
  'Model Test Papers',
  'Learning Resources',
] as const;

export const MATERIAL_CATEGORY_BN: Record<string, string> = {
  'PDF Notes': 'পিডিএফ নোটস',
  'Chapter-wise Suggestions': 'অধ্যায়ভিত্তিক সাজেশন',
  'Practice Questions': 'অনুশীলন প্রশ্ন',
  'Model Test Papers': 'মডেল টেস্ট পেপার',
  'Learning Resources': 'শিক্ষা উপকরণ',
};

export const WEEKDAYS = [
  'Saturday',
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
] as const;

export const WEEKDAY_BN: Record<string, string> = {
  Saturday: 'শনিবার',
  Sunday: 'রবিবার',
  Monday: 'সোমবার',
  Tuesday: 'মঙ্গলবার',
  Wednesday: 'বুধবার',
  Thursday: 'বৃহস্পতিবার',
  Friday: 'শুক্রবার',
};

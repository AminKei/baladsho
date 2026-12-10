
import type { TeacherProfileDetails } from "./teacher-profile.types";

export const teacherProfile: TeacherProfileDetails = {
  id: "teacher-1",
  userId: "user-1",

  phoneNumber: "09120000000",
  firstName: "نگار",
  lastName: "کاظمی",
  avatar: undefined,

  introduction:
    "مدرس مکالمه و آیلتس با تمرکز روی روانی گفتار و تقویت مهارت زبان‌آموزان. مسیر اختصاصی هر هنرجو بر اساس سطح، هدف و زمان آزاد او نوشته می‌شود.",

  experienceYears: 9,
  teachingMode: "both",
  city: "تهران",
  skillId: "skill-english",
  status: "approved",
  createdAt: "2024-06-15",

  skillTitle: "زبان انگلیسی",

  rating: 5,
  reviewsCount: 101,

  pricePerSession: 380000,
  sessionDuration: 60,
  responseTime: "کمتر از ۱ ساعت",

  location: {
    city: "تهران",
    address: "سعادت‌آباد",
    instituteName: "آموزشگاه زبان",
  },

  experiences: [
    {
      id: "experience-1",
      title: "مدرس زبان انگلیسی",
      organization: "مؤسسه زبان سفیر",
      dateRange: "۱۳۹۵ تا کنون",
      description:
        "تدریس مکالمه بزرگسالان و دوره‌های آمادگی آیلتس با رویکرد افزایش اعتمادبه‌نفس.",
    },
    {
      id: "experience-2",
      title: "مترجم و مصحح",
      organization: "فریلنسر",
      dateRange: "۱۳۹۳ تا ۱۳۹۶",
      description:
        "ترجمه متون تخصصی و تولید محتوای آموزشی زبان.",
    },
  ],

  certificates: [
    {
      id: "certificate-1",
      title: "کارشناسی ارشد آموزش زبان انگلیسی",
      issuer: "دانشگاه علامه طباطبایی",
      year: "۱۳۹۵",
      isVerified: true,
    },
    {
      id: "certificate-2",
      title: "مدرک TESOL",
      issuer: "Trinity College London",
      year: "۱۳۹۸",
      isVerified: true,
    },
  ],

  ratingDistribution: [
    { rating: 5, count: 85 },
    { rating: 4, count: 12 },
    { rating: 3, count: 3 },
    { rating: 2, count: 1 },
    { rating: 1, count: 0 },
  ],

  reviews: [
    {
      id: "review-1",
      reviewerName: "سارا احمدی",
      rating: 5,
      comment:
        "روش تدریس بسیار خوبی دارند و کلاس‌ها کاملاً منظم و کاربردی هستند.",
      createdAt: "۱۴۰۵/۰۸/۲۰",
    },
    {
      id: "review-2",
      reviewerName: "علی رضایی",
      rating: 5,
      comment:
        "برای آمادگی آزمون آیلتس از ایشان کمک گرفتم و تجربه بسیار خوبی بود.",
      createdAt: "۱۴۰۵/۰۷/۱۵",
    },
    {
      id: "review-3",
      reviewerName: "مریم محمدی",
      rating: 4,
      comment:
        "توضیحات واضح و تمرین‌های خوبی دارند. از کلاس‌ها راضی بودم.",
      createdAt: "۱۴۰۵/۰۶/۱۰",
    },
  ],

  stats: {
    profileViews: 5720,
    searchAppearances: 342,
    studentCount: 101,
  },
};

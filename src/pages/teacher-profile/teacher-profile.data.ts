import type { TeacherPublicProfile } from "@/features/teachers/types/teacher-public-profile.types";

export const teacherProfileData: TeacherPublicProfile = {
  experiences: [
    {
      id: "experience-1",
      title: "مدرس گیتار",
      organization: "آموزشگاه موسیقی آوای هنر",
      period: "۱۳۹۷ تا کنون",
      description:
        "تدریس خصوصی و گروهی گیتار برای رده سنی مختلف، با تمرکز بر آموزش اصولی و کاربردی.",
    },
    {
      id: "experience-2",
      title: "نوازنده گروه",
      organization: "گروه موسیقی رها",
      period: "۱۳۹۴ تا ۱۳۹۸",
      description: "اجرای کنسرت‌های صحنه‌ای و ضبط آلبوم‌های موسیقی گروهی.",
    },
  ],
  documents: [
    {
      id: "document-1",
      title: "کارشناسی موسیقی",
      issuer: "دانشگاه هنر تهران",
      year: "۱۳۹۴",
      status: "approved",
    },
    {
      id: "document-2",
      title: "مدرک بین‌المللی تئوری موسیقی ABRSM",
      issuer: "لندن",
      year: "۱۳۹۶",
      status: "approved",
    },
  ],
  id: "teacher-1",
  userId: "user-1",

  firstName: "علی",
  lastName: "محمدی",
  avatar: undefined,

  skillId: "skill-2",
  skillTitle: "React.js",
  categoryTitle: "برنامه‌نویسی",
  profileViews: 5730,
  studentsCount: 214,
  introduction:
    "مدرس توسعه فرانت‌اند و طراحی رابط کاربری با تجربه آموزش به علاقه‌مندان برنامه‌نویسی",

  experienceYears: 5,

  teachingMode: "both",
  city: "اصفهان",
  address: "اصفهان، محدوده چهارباغ",
  instituteName: undefined,

  phoneNumber: "09120000001",
  pricePerSession: 350000,

  rating: 4.8,
  reviewsCount: 24,

  isVerified: true,
  isPopular: true,

  status: "approved",
  createdAt: "2025-10-15",

  about:
    "من علی محمدی هستم و در زمینه توسعه رابط کاربری و برنامه‌نویسی فرانت‌اند فعالیت می‌کنم. علاقه‌مندم مفاهیم برنامه‌نویسی را به شکل کاربردی و پروژه‌محور آموزش بدهم تا هنرجوها بتوانند آموخته‌های خودشان را در پروژه‌های واقعی استفاده کنند.",

  education: ["کارشناسی مهندسی کامپیوتر", "دوره تخصصی توسعه وب"],

  specialties: [
    "React.js",
    "JavaScript",
    "TypeScript",
    "HTML و CSS",
    "طراحی رابط کاربری",
  ],

  reviews: [
    {
      id: "review-1",
      userName: "سارا احمدی",
      userAvatar: undefined,
      rating: 5,
      comment:
        "توضیحات مدرس بسیار واضح و کاربردی بود. مطالب را با مثال‌های واقعی آموزش می‌دهند.",
      createdAt: "2026-11-20",
    },
    {
      id: "review-2",
      userName: "محمد رضایی",
      userAvatar: undefined,
      rating: 4.5,
      comment: "تجربه خوبی داشتم. آموزش‌ها منظم و قابل فهم بودند.",
      createdAt: "2026-11-12",
    },
    {
      id: "review-3",
      userName: "نگار کریمی",
      userAvatar: undefined,
      rating: 5,
      comment:
        "برای یادگیری React مدرس مناسبی هستند و به سؤالات با حوصله پاسخ می‌دهند.",
      createdAt: "2026-10-28",
    },
  ],
};

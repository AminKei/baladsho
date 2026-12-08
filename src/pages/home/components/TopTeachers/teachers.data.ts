
import type { TeacherCardData } from "@/features/teachers/types/teacher-card.types";

export const topTeachers: TeacherCardData[] = [
  {
    id: "teacher-1",
    firstName: "علی",
    lastName: "محمدی",
    skill: "طراحی رابط کاربری با فیگما",
    introduction:
      "طراح محصول؛ آموزش فیگما در قالب کیس‌استادی واقعی",
    rating: 4.9,
    reviewsCount: 98,
    experienceYears: 8,
    teachingMode: "both",
    city: "اصفهان",
    isVerified: true,
    pricePerSession: 450000,
  },
  {
    id: "teacher-2",
    firstName: "سارا",
    lastName: "احمدی",
    skill: "زبان انگلیسی",
    introduction:
      "مدرس مکالمه و آیلتس با تمرکز روی روان صحبت کردن",
    rating: 5.0,
    reviewsCount: 21,
    experienceYears: 5,
    teachingMode: "online",
    city: "تهران",
    isVerified: true,
    pricePerSession: 380000,
  },
  {
    id: "teacher-3",
    firstName: "محمد",
    lastName: "رضایی",
    skill: "آموزش برنامه‌نویسی React",
    introduction:
      "آموزش پروژه‌محور React و توسعه رابط کاربری",
    rating: 4.7,
    reviewsCount: 45,
    experienceYears: 6,
    teachingMode: "in-person",
    city: "شیراز",
    isVerified: true,
    pricePerSession: 400000,
  },
];

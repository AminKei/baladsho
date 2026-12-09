
import type { TeacherProfile } from "@/features/teachers/types/teacher.types";

export interface CategoryTeacher extends TeacherProfile {
  skillTitle: string;
  rating: number;
  reviewsCount: number;
}

export const categoryTeachers: CategoryTeacher[] = [
  {
    id: "teacher-1",
    userId: "user-1",
    phoneNumber: "09130000001",
    firstName: "علی",
    lastName: "محمدی",
    avatar: undefined,
    introduction: "مدرس توسعه فرانت‌اند و طراحی رابط کاربری",
    experienceYears: 5,
    teachingMode: "online",
    city: "اصفهان",
    skillId: "skill-2",
    status: "approved",
    createdAt: "2026-01-10",
    skillTitle: "React.js",
    rating: 4.8,
    reviewsCount: 24,
  },
  {
    id: "teacher-2",
    userId: "user-2",
    phoneNumber: "09130000002",
    firstName: "سارا",
    lastName: "احمدی",
    avatar: undefined,
    introduction: "مدرس جاوااسکریپت و تایپ‌اسکریپت",
    experienceYears: 4,
    teachingMode: "both",
    city: "تهران",
    skillId: "skill-1",
    status: "approved",
    createdAt: "2026-02-15",
    skillTitle: "JavaScript",
    rating: 4.9,
    reviewsCount: 31,
  },
  {
    id: "teacher-3",
    userId: "user-3",
    phoneNumber: "09130000003",
    firstName: "محمد",
    lastName: "رضایی",
    avatar: undefined,
    introduction: "مدرس پایتون و مبانی برنامه‌نویسی",
    experienceYears: 3,
    teachingMode: "in-person",
    city: "اصفهان",
    skillId: "skill-4",
    status: "approved",
    createdAt: "2026-03-01",
    skillTitle: "Python",
    rating: 4.6,
    reviewsCount: 15,
  },
];

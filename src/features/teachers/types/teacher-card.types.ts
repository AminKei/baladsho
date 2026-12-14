import type { TeachingMode } from "@/features/teachers/types/teacher.types";

export interface TeacherCardData {
  id: string;
  isPopular?: boolean;

  firstName: string;
  lastName: string;
  avatar?: string;

  skill: string;
  introduction?: string;

  rating?: number;
  reviewsCount?: number;

  experienceYears?: number;
  teachingMode: TeachingMode;

  city?: string;
  isVerified?: boolean;

  pricePerSession?: number;
}

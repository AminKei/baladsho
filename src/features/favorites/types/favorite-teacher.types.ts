import type { TeachingMode } from "@/features/teachers/types/teacher.types";

export interface FavoriteTeacher {
  id: string;
  firstName: string;
  lastName: string;
  avatar?: string;

  specialty: string;

  rating?: number;
  reviewCount?: number;

  city?: string;
  experience?: number;
  price?: number;

  teachingMode: TeachingMode;

  savedAt: string;
}
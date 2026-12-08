
// import type { TeachingMode } from "./teacher.types";

// export interface TeacherCardData {
//   id: string;
//   firstName: string;
//   lastName: string;
//   skill: string;
//   avatar?: string;
//   introduction?: string;
//   rating: number;
//   reviewsCount: number;
//   experienceYears?: number;
//   teachingMode: TeachingMode;
//   city?: string;
//   isVerified: boolean;
//   pricePerSession?: number;
// }


import type { TeachingMode } from "./teacher.types";

export interface TeacherCardData {
  id: string;
  firstName: string;
  lastName: string;
  skill: string;
  avatar?: string;
  introduction?: string;
  rating?: number;
  reviewsCount?: number;
  experienceYears?: number;
  teachingMode: TeachingMode;
  city?: string;
  isVerified?: boolean;
  pricePerSession?: number;
}

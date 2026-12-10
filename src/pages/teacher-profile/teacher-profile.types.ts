
import type { TeacherProfile } from "@/features/teachers/types/teacher.types";

export interface TeacherExperience {
  id: string;
  title: string;
  organization: string;
  dateRange: string;
  description?: string;
}

export interface TeacherCertificate {
  id: string;
  title: string;
  issuer: string;
  year: string;
  isVerified: boolean;
}

export interface TeacherReview {
  id: string;
  reviewerName: string;
  reviewerAvatar?: string;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface TeacherRatingDistribution {
  rating: 1 | 2 | 3 | 4 | 5;
  count: number;
}

export interface TeacherProfileLocation {
  city: string;
  address?: string;
  instituteName?: string;
}

export interface TeacherProfileStats {
  profileViews: number;
  searchAppearances: number;
  studentCount: number;
}

export interface TeacherProfileDetails extends TeacherProfile {
  skillTitle: string;

  rating: number;
  reviewsCount: number;

  pricePerSession?: number;
  sessionDuration?: number;
  responseTime?: string;

  location?: TeacherProfileLocation;

  experiences: TeacherExperience[];
  certificates: TeacherCertificate[];

  ratingDistribution: TeacherRatingDistribution[];
  reviews: TeacherReview[];

  stats: TeacherProfileStats;
}

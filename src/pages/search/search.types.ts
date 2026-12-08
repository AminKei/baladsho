import type { TeacherModeFilter } from "@/features/teachers/types/teacher.types";

export type SearchSortOption =
  | "relevance"
  | "newest"
  | "highest-rated";

export interface SearchFilters {
  query: string;
  categorySlug?: string;
  skillId?: string;
  teachingMode: TeacherModeFilter;
  city?: string;
  onlyVerified: boolean;
  sortBy: SearchSortOption;
}

export interface SearchFilterOptions {
  categories: {
    label: string;
    value: string;
  }[];

  skills: {
    label: string;
    value: string;
  }[];

  cities: {
    label: string;
    value: string;
  }[];
}

import type { TeacherProfile } from "@/features/teachers/types/teacher.types";

export interface SearchTeacher extends TeacherProfile {
  categorySlug: string;
  skillTitle: string;
  rating: number;
  reviewsCount: number;
  isVerified: boolean;
}
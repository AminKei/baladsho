import type {
  SearchFilters,
  SearchSortOption,
} from "./search.types";

export const DEFAULT_SEARCH_FILTERS: SearchFilters = {
  query: "",
  categorySlug: undefined,
  skillId: undefined,
  teachingMode: "all",
  city: undefined,
  onlyVerified: false,
  sortBy: "relevance",
};

export const SEARCH_SORT_OPTIONS: SearchSortOption[] = [
  "relevance",
  "newest",
  "highest-rated",
];
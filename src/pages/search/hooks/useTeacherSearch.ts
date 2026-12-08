
import { useEffect, useMemo, useState } from "react";

import { searchTeachers } from "../search.data";
import { DEFAULT_SEARCH_FILTERS } from "../search.constants";
import { filterAndSortTeachers } from "../logic/search.logic";

import type { SearchFilters } from "../search.types";

export const useTeacherSearch = (initialQuery = "") => {
  const normalizedInitialQuery = initialQuery.trim();

  const [filters, setFilters] = useState<SearchFilters>({
    ...DEFAULT_SEARCH_FILTERS,
    query: normalizedInitialQuery,
  });

  // هماهنگ‌سازی عبارت جستجو با URL
  useEffect(() => {
    setFilters((previous) => {
      if (previous.query === normalizedInitialQuery) {
        return previous;
      }

      return {
        ...previous,
        query: normalizedInitialQuery,
      };
    });
  }, [normalizedInitialQuery]);

  // فیلتر و مرتب‌سازی مدرس‌ها
  const results = useMemo(
    () => filterAndSortTeachers(searchTeachers, filters),
    [filters],
  );

  // به‌روزرسانی فیلترها
  const updateFilters = (updates: Partial<SearchFilters>) => {
    setFilters((previous) => ({
      ...previous,
      ...updates,
    }));
  };

  // پاک کردن فیلترها بدون حذف عبارت جستجو
  const resetFilters = () => {
    setFilters((previous) => ({
      ...DEFAULT_SEARCH_FILTERS,
      query: previous.query,
    }));
  };

  return {
    filters,
    results,
    totalResults: results.length,
    updateFilters,
    resetFilters,
  };
};

import { categories } from "@/pages/categories/categories.data";
import { skillsByCategory } from "@/pages/category-detail/category-detail.data";
import { searchTeachers } from "./search.data";
import type { SearchFilterOptions } from "./search.types";

// دسته‌بندی‌های فعال
const categoryOptions = categories
  .filter((category) => category.isActive)
  .sort((a, b) => a.order - b.order)
  .map((category) => ({
    label: category.title,
    value: category.slug,
  }));

// مهارت‌های فعال
const skillOptions = Object.values(skillsByCategory)
  .flat()
  .filter((skill) => skill.isActive)
  .map((skill) => ({
    label: skill.title,
    value: skill.id,
  }));

// شهرهای موجود در داده‌های مدرس‌ها
const cityOptions = Array.from(
  new Set(
    searchTeachers
      .map((teacher) => teacher.city)
      .filter((city): city is string => Boolean(city)),
  ),
)
  .sort((a, b) => a.localeCompare(b, "fa"))
  .map((city) => ({
    label: city,
    value: city,
  }));

export const searchFilterOptions: SearchFilterOptions = {
  categories: categoryOptions,
  skills: skillOptions,
  cities: cityOptions,
};

export interface CategoryItem {
  id: number;
  slug: string;
  title: string;
  icon: string;
  teacherCount: number;
}

export const popularCategories: CategoryItem[] = [
  {
    id: 1,
    slug: "programming",
    title: "برنامه‌نویسی",
    icon: "💻",
    teacherCount: 24,
  },
  {
    id: 2,
    slug: "design",
    title: "طراحی گرافیک",
    icon: "🎨",
    teacherCount: 18,
  },
  {
    id: 3,
    slug: "languages",
    title: "زبان‌های خارجی",
    icon: "🌍",
    teacherCount: 32,
  },
  {
    id: 4,
    slug: "music",
    title: "موسیقی",
    icon: "🎵",
    teacherCount: 15,
  },
  {
    id: 5,
    slug: "photography",
    title: "عکاسی",
    icon: "📷",
    teacherCount: 12,
  },
  {
    id: 6,
    slug: "business",
    title: "کسب‌وکار",
    icon: "📊",
    teacherCount: 20,
  },
    {
    id: 7,
    slug: "cooking",
    title: "اشپزی",
    icon: "📊",
    teacherCount: 12,
  },
];

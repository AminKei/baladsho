export type CategoryIcon =
  | "music"
  | "programming"
  | "languages"
  | "design"
  | "commentoutlined "
  | "workout"
  | "photography";

export interface CategoryItem {
  id: number;
  slug: string;
  title: string;
  icon: CategoryIcon;
  teacherCount: number;
}

export const popularCategories: CategoryItem[] = [
  {
    id: 1,
    slug: "music",
    title: "موسیقی",
    icon: "music",
    teacherCount: 15,
  },
  {
    id: 2,
    slug: "programming",
    title: "برنامه‌نویسی",
    icon: "programming",
    teacherCount: 24,
  },
  {
    id: 3,
    slug: "languages",
    title: "زبان‌های خارجی",
    icon: "languages",
    teacherCount: 32,
  },
  {
    id: 4,
    slug: "design",
    title: "طراحی گرافیک",
    icon: "design",
    teacherCount: 18,
  },
  {
    id: 5,
    slug: "photography",
    title: "عکاسی و فیلم",
    icon: "photography",
    teacherCount: 12,
  },

  {
    id: 6,
    slug: "workout",
    title: "ورزش و تناسب اندام",
    icon: "workout",
    teacherCount: 2,
  },
];

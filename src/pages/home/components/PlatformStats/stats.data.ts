
export interface PlatformStat {
  id: string;
  value: number;
  label: string;
  suffix?: string;
}

export const platformStats: PlatformStat[] = [
  {
    id: "teachers",
    value: 120,
    label: "مدرس فعال",
    suffix: "+",
  },
  {
    id: "students",
    value: 850,
    label: "کاربر ثبت‌نام‌شده",
    suffix: "+",
  },
  {
    id: "categories",
    value: 18,
    label: "دسته‌بندی",
    suffix: "",
  },
  {
    id: "skills",
    value: 65,
    label: "مهارت آموزشی",
    suffix: "+",
  },
];

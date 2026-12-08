
export interface NewTeacherItem {
  id: string;
  firstName: string;
  lastName: string;
  skill: string;
  city: string;
  teachingMode: "online" | "in-person";
}

export const newTeachers: NewTeacherItem[] = [
  {
    id: "new-teacher-1",
    firstName: "نگار",
    lastName: "کریمی",
    skill: "طراحی رابط کاربری",
    city: "اصفهان",
    teachingMode: "online",
  },
  {
    id: "new-teacher-2",
    firstName: "امیر",
    lastName: "حسینی",
    skill: "آموزش زبان انگلیسی",
    city: "تهران",
    teachingMode: "in-person",
  },
  {
    id: "new-teacher-3",
    firstName: "مریم",
    lastName: "صادقی",
    skill: "طراحی گرافیک",
    city: "شیراز",
    teachingMode: "online",
  },
];

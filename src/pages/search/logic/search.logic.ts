
import type { SearchTeacher, SearchFilters } from "../search.types";

export const filterAndSortTeachers = (
  teachers: SearchTeacher[],
  filters: SearchFilters,
): SearchTeacher[] => {
  const query = filters.query.trim().toLocaleLowerCase("fa");

  const filteredTeachers = teachers.filter((teacher) => {
    // فقط مدرس‌های تأییدشده
    if (teacher.status !== "approved") {
      return false;
    }

    // جستجو در اطلاعات مدرس
    if (query) {
      const searchableText = [
        teacher.firstName,
        teacher.lastName,
        teacher.skillTitle,
        teacher.introduction ?? "",
        teacher.city ?? "",
      ]
        .join(" ")
        .toLocaleLowerCase("fa");

      if (!searchableText.includes(query)) {
        return false;
      }
    }

    // فیلتر دسته‌بندی
    if (
      filters.categorySlug &&
      teacher.categorySlug !== filters.categorySlug
    ) {
      return false;
    }

    // فیلتر مهارت
    if (filters.skillId && teacher.skillId !== filters.skillId) {
      return false;
    }

    // فیلتر شیوه تدریس
    if (filters.teachingMode === "online") {
      if (
        teacher.teachingMode !== "online" &&
        teacher.teachingMode !== "both"
      ) {
        return false;
      }
    }

    if (filters.teachingMode === "in-person") {
      if (
        teacher.teachingMode !== "in-person" &&
        teacher.teachingMode !== "both"
      ) {
        return false;
      }
    }

    // فیلتر شهر: فقط مدرس‌های دارای امکان تدریس حضوری
    if (filters.city) {
      if (teacher.teachingMode === "online") {
        return false;
      }

      if (teacher.city !== filters.city) {
        return false;
      }
    }

    // فقط مدرس‌های تأییدشده
    if (filters.onlyVerified && !teacher.isVerified) {
      return false;
    }

    return true;
  });

  // مرتب‌سازی نتایج
  switch (filters.sortBy) {
    case "newest":
      return filteredTeachers.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime(),
      );

    case "highest-rated":
      return filteredTeachers.sort(
        (a, b) => b.rating - a.rating,
      );

    case "relevance":
    default:
      return filteredTeachers.sort((a, b) => {
        if (!query) {
          return b.rating - a.rating;
        }

        const getScore = (teacher: SearchTeacher) => {
          const fullName =
            `${teacher.firstName} ${teacher.lastName}`.toLocaleLowerCase("fa");

          const skill =
            teacher.skillTitle.toLocaleLowerCase("fa");

          let score = 0;

          if (fullName.includes(query)) score += 3;
          if (skill.includes(query)) score += 2;

          if (
            teacher.introduction
              ?.toLocaleLowerCase("fa")
              .includes(query)
          ) {
            score += 1;
          }

          return score;
        };

        return (
          getScore(b) - getScore(a) ||
          b.rating - a.rating
        );
      });
  }
};

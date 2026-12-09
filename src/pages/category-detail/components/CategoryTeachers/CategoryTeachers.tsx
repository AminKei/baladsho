
import { Empty } from "antd";

import type { TeacherCardData } from "@/features/teachers/types/teacher-card.types";
import { dictionary } from "@/dictionaries";

import type { CategoryTeacher } from "../../category-teachers.data";

import "./CategoryTeachers.css";
import TeacherListCard from "@/components/common/TeacherCards/TeacherListCard/TeacherListCard";

interface CategoryTeachersProps {
  teachers: CategoryTeacher[];
  onTeacherClick: (teacherId: string) => void;
}

function CategoryTeachers({
  teachers,
  onTeacherClick,
}: CategoryTeachersProps) {
  const approvedTeachers = teachers.filter(
    (teacher) => teacher.status === "approved",
  );

  if (approvedTeachers.length === 0) {
    return (
      <Empty
        className="category-teachers__empty"
        description={dictionary.categories.noTeachers}
      />
    );
  }

  return (
    <section className="category-teachers">
      <div className="category-teachers__header">
        <h3>{dictionary.categories.relatedTeachers}</h3>

        <span className="category-teachers__count">
          {approvedTeachers.length.toLocaleString("fa-IR")}
        </span>
      </div>

      <div className="category-teachers__list">
        {approvedTeachers.map((teacher) => {
          const teacherCardData: TeacherCardData = {
            id: teacher.id,
            firstName: teacher.firstName,
            lastName: teacher.lastName,
            avatar: teacher.avatar,
            skill: teacher.skillTitle,
            introduction: teacher.introduction,
            rating: teacher.rating,
            reviewsCount: teacher.reviewsCount,
            experienceYears: teacher.experienceYears,
            teachingMode: teacher.teachingMode,
            city: teacher.city,
          };

          return (
            <TeacherListCard
              key={teacher.id}
              teacher={teacherCardData}
              onClick={onTeacherClick}
            />
          );
        })}
      </div>
    </section>
  );
}

export default CategoryTeachers;

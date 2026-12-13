import { Badge, Empty, Flex, Typography } from "antd";

import type { TeacherCardData } from "@/features/teachers/types/teacher-card.types";
import { dictionary } from "@/dictionaries";

import type { CategoryTeacher } from "../../category-teachers.data";

import TeacherListCard from "@/components/common/TeacherCards/TeacherListCard/TeacherListCard";

import "./CategoryTeachers.css";

const { Title } = Typography;

interface CategoryTeachersProps {
  teachers: CategoryTeacher[];
  onTeacherClick: (teacherId: string) => void;
}

function CategoryTeachers({ teachers, onTeacherClick }: CategoryTeachersProps) {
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
    <Flex vertical gap={12} className="category-teachers" dir="rtl">
      <Flex
        align="center"
        justify="space-between"
        gap={12}
        className="category-teachers__header"
      >
        <Title level={5} className="category-teachers__title">
          {dictionary.categories.relatedTeachers}
        </Title>

        <Badge
          count={approvedTeachers.length.toLocaleString("fa-IR")}
          className="category-teachers__count"
          showZero
        />
      </Flex>

      <Flex vertical gap={12} className="category-teachers__list">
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
      </Flex>
    </Flex>
  );
}

export default CategoryTeachers;

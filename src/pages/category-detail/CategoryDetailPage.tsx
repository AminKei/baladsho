
import { useMemo, useState } from "react";
import { Result } from "antd";
import { useNavigate, useParams } from "react-router-dom";

import { ROUTES } from "@/app/router/paths";
import { dictionary } from "@/dictionaries";
import PageHeader from "@/components/common/PageHeader/PageHeader";
import PageSection from "@/components/common/PageSection/PageSection";

import { categories } from "@/pages/categories/categories.data";
import { skillsByCategory } from "./category-detail.data";

import type { TeacherModeFilter } from "@/features/teachers/types/teacher.types";

import CategoryInfo from "./components/CategoryInfo/CategoryInfo";
import CategorySkills from "./components/CategorySkills/CategorySkills";
import CategoryFilters from "./components/CategoryFilters/CategoryFilters";
import CategoryTeachers from "./components/CategoryTeachers/CategoryTeachers";

import "./CategoryDetailPage.css";
import { categoryTeachers } from "./ategory-teachers.data";

function CategoryDetailPage() {
  const navigate = useNavigate();
  const { slug } = useParams<{ slug: string }>();

  const [teacherFilter, setTeacherFilter] =
    useState<TeacherModeFilter>("all");

  const category = categories.find(
    (item) => item.slug === slug && item.isActive
  );

  const skills = skillsByCategory[slug ?? ""] ?? [];

  const activeSkills = useMemo(
    () => skills.filter((skill) => skill.isActive),
    [skills]
  );

  const skillIds = useMemo(
    () => new Set(activeSkills.map((skill) => skill.id)),
    [activeSkills]
  );

  const filteredTeachers = useMemo(() => {
    return categoryTeachers.filter((teacher) => {
      if (
        teacher.status !== "approved" ||
        !skillIds.has(teacher.skillId ?? "")
      ) {
        return false;
      }

      if (teacherFilter === "online") {
        return (
          teacher.teachingMode === "online" ||
          teacher.teachingMode === "both"
        );
      }

      if (teacherFilter === "in-person") {
        return (
          teacher.teachingMode === "in-person" ||
          teacher.teachingMode === "both"
        );
      }

      return true;
    });
  }, [skillIds, teacherFilter]);

  if (!category) {
    return (
      <Result
        status="404"
        title={dictionary.common.notFound}
        subTitle={dictionary.categories.categoryNotFound}
        extra={null}
      />
    );
  }

  const handleTeacherClick = (teacherId: string) => {
    navigate(
      ROUTES.TEACHER_PROFILE.replace(":id", teacherId)
    );
  };

  return (
    <main className="category-detail-page">
      <PageHeader
        title={category.title}
        showBack
      />

      <CategoryInfo
        category={category}
        skillsCount={activeSkills.length}
      />

      <PageSection
        title={dictionary.categories.skillsTitle}
        description={dictionary.categories.skillsDescription}
      >
        <CategorySkills
          skills={activeSkills}
        />
      </PageSection>

      <PageSection
        title={dictionary.categories.relatedTeachers}
        description={dictionary.categories.teachersDescription}
      >
        <CategoryFilters
          value={teacherFilter}
          onChange={setTeacherFilter}
        />

        <CategoryTeachers
          teachers={filteredTeachers}
          onTeacherClick={handleTeacherClick}
        />
      </PageSection>
    </main>
  );
}

export default CategoryDetailPage;

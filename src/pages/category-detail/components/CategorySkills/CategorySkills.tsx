import { Empty } from "antd";

import type { CategorySkill } from "@/features/categories/types/skill.types";
import { dictionary } from "@/dictionaries";

import SkillCard from "./SkillCard";

import "./CategorySkills.css";

interface CategorySkillsProps {
  skills: CategorySkill[];
  onSkillClick?: (skill: CategorySkill) => void;
}

function CategorySkills({
  skills,
  onSkillClick,
}: CategorySkillsProps) {
  const activeSkills = skills
    .filter((skill) => skill.isActive)
    .sort((a, b) => a.order - b.order);

  if (activeSkills.length === 0) {
    return (
      <section className="category-skills" dir="rtl">
        <Empty description={dictionary.categories.noSkills} />
      </section>
    );
  }

  return (
    <section className="category-skills" dir="rtl">
      <div className="category-skills__list">
        {activeSkills.map((skill) => (
          <SkillCard
            key={skill.id}
            skill={skill}
            onClick={onSkillClick}
          />
        ))}
      </div>
    </section>
  );
}

export default CategorySkills;
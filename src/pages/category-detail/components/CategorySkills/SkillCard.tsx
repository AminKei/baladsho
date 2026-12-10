import { ArrowUpOutlined } from "@ant-design/icons";

import type { CategorySkill } from "@/features/categories/types/skill.types";
import { dictionary } from "@/dictionaries";

import "./SkillCard.css";

interface SkillCardProps {
  skill: CategorySkill;
  onClick?: (skill: CategorySkill) => void;
}

function SkillCard({ skill, onClick }: SkillCardProps) {
  return (
    <article
      className={`skill-card ${onClick ? "skill-card--clickable" : ""}`}
      onClick={() => onClick?.(skill)}
      onKeyDown={(event) => {
        if (onClick && (event.key === "Enter" || event.key === " ")) {
          event.preventDefault();
          onClick(skill);
        }
      }}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      dir="rtl"
    >
      <div className="skill-card__content">
        <h3 className="skill-card__title">{skill.title}</h3>

        <span className="skill-card__count">
          {skill.teachersCount.toLocaleString("fa-IR")}{" "}
          {dictionary.categories.teacher}
        </span>
      </div>

      <ArrowUpOutlined className="skill-card__arrow" />
    </article>
  );
}

export default SkillCard;
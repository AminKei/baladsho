
import { LeftOutlined } from "@ant-design/icons";

import type { Category } from "@/features/categories/types/category.types";
import { dictionary } from "@/dictionaries";

import "./CategoryCard.css";

interface CategoryCardProps {
  category: Category;
  skills?: string[];
  onClick: (slug: string) => void;
  maxSkills?: number;
  showDescription?: boolean;
  showTeacherCount?: boolean;
  showSkills?: boolean;
}

function CategoryCard({
  category,
  skills = [],
  onClick,
  maxSkills = 4,
  showDescription = true,
  showTeacherCount = true,
  showSkills = true,
}: CategoryCardProps) {
  const visibleSkills = skills.slice(0, maxSkills);

  const remainingSkills = Math.max(
    0,
    category.skillsCount - visibleSkills.length,
  );

  const handleClick = () => {
    onClick(category.slug);
  };

  return (
    <article
      className="category-card"
      dir="rtl"
      role="button"
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          handleClick();
        }
      }}
      aria-label={`مشاهده دسته‌بندی ${category.title}`}
    >
      <div className="category-card__main">
        <div
          className="category-card__icon"
          style={{ backgroundColor: category.color }}
        >
          <span>{category.icon}</span>
        </div>

        <div className="category-card__information">
          <div className="category-card__heading">
            <h3 className="category-card__title">
              {category.title}
            </h3>

            {showTeacherCount && (
              <span className="category-card__teacher-count">
                {category.teachersCount.toLocaleString("fa-IR")}
                {" "}
                {dictionary.categories.teacher}
              </span>
            )}
          </div>

          {showDescription && (
            <p className="category-card__description">
              {category.description}
            </p>
          )}
        </div>

        <LeftOutlined className="category-card__arrow" />
      </div>

      {showSkills && (
        <div className="category-card__footer">
          <div className="category-card__skills">
            {visibleSkills.map((skill, index) => (
              <span
                className="category-card__skill"
                key={`${category.id}-${index}`}
              >
                {skill}
              </span>
            ))}
          </div>

          <span className="category-card__remaining">
            +{remainingSkills.toLocaleString("fa-IR")}{" "}
            {dictionary.categories.skill}
          </span>
        </div>
      )}
    </article>
  );
}

export default CategoryCard;

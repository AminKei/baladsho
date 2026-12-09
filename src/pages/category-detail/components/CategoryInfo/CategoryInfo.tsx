
import { AppstoreOutlined, UserOutlined } from "@ant-design/icons";
import type { Category } from "@/features/categories/types/category.types";
import { dictionary } from "@/dictionaries";

import "./CategoryInfo.css";

interface CategoryInfoProps {
  category: Category;
  skillsCount: number;
  teachersCount?: number;
}

function CategoryInfo({
  category,
  skillsCount,
  teachersCount,
}: CategoryInfoProps) {
  const totalTeachers = teachersCount ?? category.teachersCount;

  return (
    <section className="category-info" dir="rtl">
      <div className="category-info__decoration" />

      <div className="category-info__main">
        <div className="category-info__icon">
          <span>{category.icon}</span>
        </div>

        <div className="category-info__content">
          <h2 className="category-info__title">
            {category.title}
          </h2>

          <p className="category-info__description">
            {category.description}
          </p>

          <div className="category-info__stats">
            <div className="category-info__stat">
              <AppstoreOutlined />
              <span>
                {skillsCount.toLocaleString("fa-IR")}{" "}
                {dictionary.categories.skill}
              </span>
            </div>

            <span className="category-info__separator">·</span>

            <div className="category-info__stat">
              <UserOutlined />
              <span>
                {totalTeachers.toLocaleString("fa-IR")}{" "}
                {dictionary.categories.teacher}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CategoryInfo;

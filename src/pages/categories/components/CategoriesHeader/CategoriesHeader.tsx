import { RightOutlined } from "@ant-design/icons";
import { useNavigate } from "react-router-dom";

import { dictionary } from "@/dictionaries";

import "./CategoriesHeader.css";

interface CategoriesHeaderProps {
  categoriesCount: number;
  skillsCount: number;
}

function CategoriesHeader({
  categoriesCount,
  skillsCount,
}: CategoriesHeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="categories-header" dir="rtl">
      <button
        type="button"
        className="categories-header__back"
        onClick={() => navigate(-1)}
        aria-label="بازگشت"
      >
        <RightOutlined />
      </button>

      <div className="categories-header__content">
        <h1 className="categories-header__title">
          {dictionary.categories.title}
        </h1>

        <p className="categories-header__description">
          {categoriesCount.toLocaleString("fa-IR")} دسته و بیش از{" "}
          {skillsCount.toLocaleString("fa-IR")} مهارت
        </p>
      </div>
    </header>
  );
}

export default CategoriesHeader;
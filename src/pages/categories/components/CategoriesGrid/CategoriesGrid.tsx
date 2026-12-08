import { Empty } from "antd";
import type { Category } from "@/features/categories/types/category.types";
import CategoryCard from "../CategoryCard/CategoryCard";
import "./CategoriesGrid.css";
import { dictionary } from "@/dictionaries";
interface CategoriesGridProps {
  categories: Category[];
  onCategoryClick: (slug: string) => void;
}

function CategoriesGrid({ categories, onCategoryClick }: CategoriesGridProps) {
  const activeCategories = categories
    .filter((category) => category.isActive)
    .sort((a, b) => a.order - b.order);

  if (activeCategories.length === 0) {
    return <Empty description={dictionary.categories.empty} />;
  }

  return (
    <div className="categories-grid">
      {activeCategories.map((category) => (
        <CategoryCard
          key={category.id}
          category={category}
          onClick={onCategoryClick}
        />
      ))}
    </div>
  );
}

export default CategoriesGrid;

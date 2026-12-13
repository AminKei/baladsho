import { Empty, Flex } from "antd";

import type { Category } from "@/features/categories/types/category.types";
import { dictionary } from "@/dictionaries";
import { skillsByCategory } from "@/pages/category-detail/category-detail.data";

import CategoryCard from "../CategoryCard/CategoryCard";

interface CategoriesGridProps {
  categories: Category[];
  onCategoryClick: (slug: string) => void;
}

function CategoriesGrid({ categories, onCategoryClick }: CategoriesGridProps) {
  const activeCategories = categories
    .filter((category) => category.isActive)
    .sort((a, b) => a.order - b.order);

  if (activeCategories.length === 0) {
    return (
      <Empty
        image={Empty.PRESENTED_IMAGE_SIMPLE}
        description={dictionary.categories.noSearchResults}
      />
    );
  }

  return (
    <Flex vertical gap={12} style={{ width: "100%" }}>
      {activeCategories.map((category) => {
        const skills =
          skillsByCategory[category.slug]
            ?.filter((skill) => skill.isActive)
            .sort((a, b) => a.order - b.order)
            .map((skill) => skill.title) ?? [];

        return (
          <CategoryCard
            key={category.id}
            category={category}
            skills={skills}
            maxSkills={4}
            showDescription
            showTeacherCount
            showSkills
            onClick={onCategoryClick}
          />
        );
      })}
    </Flex>
  );
}

export default CategoriesGrid;

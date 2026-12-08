
import { Card, Typography } from "antd";
import type { Category } from "@/features/categories/types/category.types";
import "./CategoryCard.css";

const { Text, Title } = Typography;

interface CategoryCardProps {
  category: Category;
  onClick: (slug: string) => void;
}

function CategoryCard({ category, onClick }: CategoryCardProps) {
  return (
    <Card
      className="category-card"
      hoverable
      onClick={() => onClick(category.slug)}
      styles={{ body: { padding: 14 } }}
    >
      <div
        className="category-card__icon"
        style={{ backgroundColor: category.color }}
      >
        <span>{category.icon}</span>
      </div>

      <Title level={5} className="category-card__title">
        {category.title}
      </Title>

      <Text className="category-card__description">
        {category.description}
      </Text>

      <div className="category-card__stats">
        <Text type="secondary">
          {category.skillsCount.toLocaleString("fa-IR")} مهارت
        </Text>

        <Text type="secondary">
          {category.teachersCount.toLocaleString("fa-IR")} مدرس
        </Text>
      </div>
    </Card>
  );
}

export default CategoryCard;

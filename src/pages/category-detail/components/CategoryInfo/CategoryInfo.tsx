
import { Card, Typography } from "antd";
import { AppstoreOutlined, UserOutlined } from "@ant-design/icons";
import type { Category } from "@/features/categories/types/category.types";
import { dictionary } from "@/dictionaries";
import "./CategoryInfo.css";

const { Title, Paragraph, Text } = Typography;

interface CategoryInfoProps {
  category: Category;
  skillsCount: number;
}

function CategoryInfo({ category, skillsCount }: CategoryInfoProps) {
  return (
    <Card className="category-info">
      <div
        className="category-info__icon"
        style={{ backgroundColor: category.color }}
      >
        <span>{category.icon}</span>
      </div>

      <Title level={4} className="category-info__title">
        {category.title}
      </Title>

      <Paragraph className="category-info__description">
        {category.description}
      </Paragraph>

      <div className="category-info__stats">
        <div className="category-info__stat">
          <AppstoreOutlined />
          <Text>
            {skillsCount.toLocaleString("fa-IR")}{" "}
            {dictionary.categories.skill}
          </Text>
        </div>

        <div className="category-info__stat">
          <UserOutlined />
          <Text>
            {category.teachersCount.toLocaleString("fa-IR")}{" "}
            {dictionary.categories.teacher}
          </Text>
        </div>
      </div>
    </Card>
  );
}

export default CategoryInfo;

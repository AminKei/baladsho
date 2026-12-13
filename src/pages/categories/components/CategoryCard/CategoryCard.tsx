import { Card, Flex, Typography, Tag } from "antd";
import { LeftOutlined } from "@ant-design/icons";

import type { KeyboardEvent } from "react";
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

const { Title, Text, Paragraph } = Typography;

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

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      handleClick();
    }
  };

  return (
    <Card
      className="category-card"
      dir="rtl"
      hoverable
      tabIndex={0}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      aria-label={`مشاهده دسته‌بندی ${category.title}`}
      styles={{ body: { padding: 0 } }}
    >
      <Flex vertical gap={12}>
        <Flex align="center" gap={12} className="category-card__main">
          <Flex
            align="center"
            justify="center"
            className="category-card__icon"
            style={{ backgroundColor: category.color }}
          >
            <Text className="category-card__icon-text">{category.icon}</Text>
          </Flex>

          <Flex
            vertical
            flex={1}
            gap={5}
            className="category-card__information"
          >
            <Flex
              align="center"
              wrap="wrap"
              gap={7}
              className="category-card__heading"
            >
              <Title level={5} className="category-card__title">
                {category.title}
              </Title>

              {showTeacherCount && (
                <Tag bordered={false} className="category-card__teacher-count">
                  {category.teachersCount.toLocaleString("fa-IR")}{" "}
                  {dictionary.categories.teacher}
                </Tag>
              )}
            </Flex>

            {showDescription && (
              <Paragraph className="category-card__description">
                {category.description}
              </Paragraph>
            )}
          </Flex>

          <LeftOutlined className="category-card__arrow" />
        </Flex>

        {showSkills && (
          <Flex
            align="center"
            justify="space-between"
            gap={8}
            className="category-card__footer"
          >
            <Flex
              align="center"
              wrap="wrap"
              gap={6}
              className="category-card__skills"
            >
              {visibleSkills.map((skill, index) => (
                <Tag
                  bordered={false}
                  className="category-card__skill"
                  key={`${category.id}-${index}`}
                >
                  {skill}
                </Tag>
              ))}
            </Flex>

            <Text className="category-card__remaining">
              +{remainingSkills.toLocaleString("fa-IR")}{" "}
              {dictionary.categories.skill}
            </Text>
          </Flex>
        )}
      </Flex>
    </Card>
  );
}

export default CategoryCard;

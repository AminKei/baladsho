import { Card, Flex, Typography } from "antd";
import { AppstoreOutlined, UserOutlined } from "@ant-design/icons";

import type { Category } from "@/features/categories/types/category.types";
import { dictionary } from "@/dictionaries";

import "./CategoryInfo.css";

interface CategoryInfoProps {
  category: Category;
  skillsCount: number;
  teachersCount?: number;
}

const { Title, Text, Paragraph } = Typography;

function CategoryInfo({
  category,
  skillsCount,
  teachersCount,
}: CategoryInfoProps) {
  const totalTeachers = teachersCount ?? category.teachersCount;

  return (
    <Card
      className="category-info"
      bordered={false}
      dir="rtl"
      styles={{ body: { padding: 0, width: "100%" } }}
    >
      <div className="category-info__decoration" />

      <Flex align="center" gap={12} className="category-info__main">
        <Flex align="center" justify="center" className="category-info__icon">
          <Text className="category-info__icon-text">{category.icon}</Text>
        </Flex>

        <Flex vertical flex={1} gap={5} className="category-info__content">
          <Title level={4} className="category-info__title">
            {category.title}
          </Title>

          <Paragraph className="category-info__description">
            {category.description}
          </Paragraph>

          <Flex
            align="center"
            wrap="wrap"
            gap={7}
            className="category-info__stats"
          >
            <Flex align="center" gap={4} className="category-info__stat">
              <AppstoreOutlined />
              <Text>
                {skillsCount.toLocaleString("fa-IR")}{" "}
                {dictionary.categories.skill}
              </Text>
            </Flex>

            <Text className="category-info__separator">·</Text>

            <Flex align="center" gap={4} className="category-info__stat">
              <UserOutlined />
              <Text>
                {totalTeachers.toLocaleString("fa-IR")}{" "}
                {dictionary.categories.teacher}
              </Text>
            </Flex>
          </Flex>
        </Flex>
      </Flex>
    </Card>
  );
}

export default CategoryInfo;


import { Card, Empty, Typography } from "antd";
import { ArrowLeftOutlined } from "@ant-design/icons";
import type { CategorySkill } from "@/features/categories/types/skill.types";
import { dictionary } from "@/dictionaries";
import "./CategorySkills.css";

const { Title, Text } = Typography;

interface CategorySkillsProps {
  skills: CategorySkill[];
  onSkillClick?: (skill: CategorySkill) => void;
}

function CategorySkills({
  skills,
  onSkillClick,
}: CategorySkillsProps) {
  const activeSkills = skills
    .filter((skill) => skill.isActive)
    .sort((a, b) => a.order - b.order);

  if (activeSkills.length === 0) {
    return (
      <Empty description={dictionary.categories.noSkills} />
    );
  }

  return (
    <section className="category-skills">
      <div className="category-skills__header">
        <Title level={5}>
          {dictionary.categories.skillsTitle}
        </Title>

        <Text type="secondary">
          {activeSkills.length.toLocaleString("fa-IR")}
        </Text>
      </div>

      <div className="category-skills__list">
        {activeSkills.map((skill) => (
          <Card
            key={skill.id}
            hoverable={Boolean(onSkillClick)}
            className="category-skills__card"
            onClick={() => onSkillClick?.(skill)}
          >
            <div className="category-skills__content">
              <div>
                <Text strong className="category-skills__title">
                  {skill.title}
                </Text>

                <Text
                  type="secondary"
                  className="category-skills__description"
                >
                  {skill.description}
                </Text>

                <Text className="category-skills__count">
                  {skill.teachersCount.toLocaleString("fa-IR")}{" "}
                  {dictionary.categories.teacher}
                </Text>
              </div>

              <ArrowLeftOutlined className="category-skills__arrow" />
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}

export default CategorySkills;

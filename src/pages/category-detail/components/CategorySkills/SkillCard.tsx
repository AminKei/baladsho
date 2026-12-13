import { Card, Flex, Typography } from "antd";
import { ArrowUpOutlined } from "@ant-design/icons";

import type { KeyboardEvent } from "react";
import type { CategorySkill } from "@/features/categories/types/skill.types";

import { dictionary } from "@/dictionaries";

import "./SkillCard.css";

interface SkillCardProps {
  skill: CategorySkill;
  onClick?: (skill: CategorySkill) => void;
}

const { Title, Text } = Typography;

function SkillCard({ skill, onClick }: SkillCardProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (onClick && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      onClick(skill);
    }
  };

  return (
    <Card
      className={`skill-card ${onClick ? "skill-card--clickable" : ""}`}
      styles={{ body: { padding: 0, width: "100%" } }}
      onClick={() => onClick?.(skill)}
      onKeyDown={handleKeyDown}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      dir="rtl"
    >
      <Flex
        align="center"
        justify="space-between"
        gap={8}
        className="skill-card__inner"
      >
        <Flex
          vertical
          align="flex-start"
          gap={2}
          flex={1}
          className="skill-card__content"
        >
          <Title level={5} className="skill-card__title">
            {skill.title}
          </Title>

          <Text className="skill-card__count">
            {skill.teachersCount.toLocaleString("fa-IR")}{" "}
            {dictionary.categories.teacher}
          </Text>
        </Flex>

        <ArrowUpOutlined className="skill-card__arrow" />
      </Flex>
    </Card>
  );
}

export default SkillCard;

import { Flex, Typography } from "antd";

import { dictionary } from "@/dictionaries";

import { platformStats } from "./stats.data";

import "./PlatformStats.css";

const { Title, Text } = Typography;

function PlatformStats() {
  const labels = dictionary.home.statistics;

  const statLabels: Record<string, string> = {
    teachers: labels.teachers,
    students: labels.students,
    categories: labels.categories,
    skills: labels.skills,
  };

  return (
    <section className="platform-stats" dir="rtl">
      <div className="platform-stats__background-grid" />

      <Flex
        align="center"
        justify="space-between"
        className="platform-stats__header"
      >
        <Title level={4} className="platform-stats__title">
          {labels.title}
        </Title>

        <Flex align="center" gap={5} className="platform-stats__live">
          <span className="platform-stats__live-dot" />
          <Text>{labels.liveUpdate}</Text>
        </Flex>
      </Flex>

      <div className="platform-stats__grid">
        {platformStats.map((stat) => (
          <Flex
            key={stat.id}
            vertical
            align="flex-start"
            justify="center"
            className="platform-stats__item"
          >
            <Title level={3} className="platform-stats__value">
              {stat.value.toLocaleString("fa-IR")}
              {stat.suffix}
            </Title>

            <Text className="platform-stats__label">{statLabels[stat.id]}</Text>
          </Flex>
        ))}
      </div>
    </section>
  );
}

export default PlatformStats;

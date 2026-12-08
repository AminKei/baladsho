
import { Typography } from "antd";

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

      <div className="platform-stats__header">
        <Title level={4} className="platform-stats__title">
          {labels.title}
        </Title>

        <div className="platform-stats__live">
          <span className="platform-stats__live-dot" />
          <span>{labels.liveUpdate}</span>
        </div>
      </div>

      <div className="platform-stats__grid">
        {platformStats.map((stat) => (
          <div
            className="platform-stats__item"
            key={stat.id}
          >
            <Title
              level={3}
              className="platform-stats__value"
            >
              {stat.value.toLocaleString("fa-IR")}
              {stat.suffix}
            </Title>

            <Text className="platform-stats__label">
              {statLabels[stat.id]}
            </Text>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PlatformStats;

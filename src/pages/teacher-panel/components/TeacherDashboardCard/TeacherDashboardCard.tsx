import type { ReactNode } from "react";
import { Card, Typography } from "antd";
import { LeftOutlined } from "@ant-design/icons";

import "./TeacherDashboardCard.css";

const { Text } = Typography;

interface TeacherDashboardCardProps {
  title: string;
  description: string;
  icon: ReactNode;
  onClick: () => void;
}

function TeacherDashboardCard({
  title,
  description,
  icon,
  onClick,
}: TeacherDashboardCardProps) {
  return (
    <Card
      hoverable
      bordered={false}
      className="teacher-dashboard-card"
      onClick={onClick}
    >
      <div className="teacher-dashboard-card__icon">{icon}</div>

      <Text strong>{title}</Text>

      <Text type="secondary" className="teacher-dashboard-card__description">
        {description}
      </Text>

      <LeftOutlined className="teacher-dashboard-card__arrow" />
    </Card>
  );
}

export default TeacherDashboardCard;

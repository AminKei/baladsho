
import {
  EyeOutlined,
  SearchOutlined,
  MessageOutlined,
} from "@ant-design/icons";

import { dictionary } from "@/dictionaries";

import "./TeacherProfileStats.css";

interface TeacherProfileStatsProps {
  profileViews: number;
  searchAppearances: number;
  reviewsCount: number;
}

function TeacherProfileStats({
  profileViews,
  searchAppearances,
  reviewsCount,
}: TeacherProfileStatsProps) {
  const stats = [
    {
      id: "profile-views",
      label: dictionary.teacher.header.profileViews,
      value: profileViews,
      icon: <EyeOutlined />,
    },
    {
      id: "search-appearances",
      label: dictionary.teacher.header.searchAppearances,
      value: searchAppearances,
      icon: <SearchOutlined />,
    },
    {
      id: "reviews",
      label: dictionary.teacher.header.reviews,
      value: reviewsCount,
      icon: <MessageOutlined />,
    },
  ];

  return (
    <section className="teacher-profile-stats">
      {stats.map((stat) => (
        <div className="teacher-profile-stats__item" key={stat.id}>
          <span className="teacher-profile-stats__icon">
            {stat.icon}
          </span>

          <strong className="teacher-profile-stats__value">
            {stat.value.toLocaleString("fa-IR")}
          </strong>

          <span className="teacher-profile-stats__label">
            {stat.label}
          </span>
        </div>
      ))}
    </section>
  );
}

export default TeacherProfileStats;

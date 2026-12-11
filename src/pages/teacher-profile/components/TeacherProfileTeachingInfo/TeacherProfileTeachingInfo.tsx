
import { Card, Tag } from "antd";
import {
  EnvironmentOutlined,
  EyeOutlined,
  SwapOutlined,
  ClockCircleOutlined,
  InfoCircleOutlined,
} from "@ant-design/icons";

import type { TeacherPublicProfile } from "@/features/teachers/types/teacher-public-profile.types";
import { dictionary } from "@/dictionaries";

import "./TeacherProfileTeachingInfo.css";

interface TeacherProfileTeachingInfoProps {
  teacher: TeacherPublicProfile;
}

function TeacherProfileTeachingInfo({
  teacher,
}: TeacherProfileTeachingInfoProps) {
  const teachingModeLabel = {
    online: dictionary.teacher.profile.online,
    "in-person": dictionary.teacher.profile.inPerson,
    both: dictionary.teacher.profile.both,
  }[teacher.teachingMode];

  const teachingLocation =
    teacher.instituteName ||
    [teacher.city, teacher.address].filter(Boolean).join("، ") ||
    dictionary.teacher.profile.locationUnavailable;

  const stats = [
    {
      id: "teaching-mode",
      title: dictionary.teacher.registration.teachingMode,
      value: teachingModeLabel,
      description: dictionary.teacher.profile.teachingModeDescription,
      icon: <SwapOutlined />,
      className: "mode",
    },
    {
      id: "location",
      title: dictionary.teacher.profile.teachingLocation,
      value:
        teacher.teachingMode === "online"
          ? dictionary.teacher.profile.online
          : teachingLocation,
      description: dictionary.teacher.profile.locationDescription,
      icon: <EnvironmentOutlined />,
      className: "location",
    },
    {
      id: "profile-views",
      title: dictionary.teacher.header.profileViews,
      value: `${(teacher.profileViews ?? 0).toLocaleString("fa-IR")} ${dictionary.teacher.profile.viewsUnit}`,
      description: dictionary.teacher.profile.viewsDescription,
      icon: <EyeOutlined />,
      className: "views",
    },
    {
      id: "experience",
      title: dictionary.teacher.profile.experience,
      value: `${teacher.experienceYears.toLocaleString("fa-IR")} ${dictionary.teacher.profile.experienceUnit}`,
      description: dictionary.teacher.profile.experienceDescription,
      icon: <ClockCircleOutlined />,
      className: "experience",
    },
  ];

  return (
    <Card
      className="teacher-profile-teaching-info"
      bordered={false}
      title={
        <div className="teacher-profile-teaching-info__header">
          <div className="teacher-profile-teaching-info__heading">
            <InfoCircleOutlined />
            <h3>{dictionary.teacher.profile.teachingConditions}</h3>
          </div>

          <span>
            {dictionary.teacher.profile.lastUpdated}
          </span>
        </div>
      }
    >
      <div className="teacher-profile-teaching-info__grid">
        {stats.map((stat) => (
          <div
            key={stat.id}
            className={`teacher-profile-teaching-info__item teacher-profile-teaching-info__item--${stat.className}`}
          >
            <div className="teacher-profile-teaching-info__item-header">
              <div className="teacher-profile-teaching-info__icon">
                {stat.icon}
              </div>

              <Tag className="teacher-profile-teaching-info__tag">
                {stat.title}
              </Tag>
            </div>

            <div className="teacher-profile-teaching-info__item-content">
              <strong>{stat.value}</strong>
              <span>{stat.description}</span>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}

export default TeacherProfileTeachingInfo;
